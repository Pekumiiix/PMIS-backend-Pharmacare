import Drug from '#models/drug'
import Prescription from '#models/prescription'
import { storeSaleValidator } from '#validators/sale'
import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'
import { DateTime } from 'luxon'

export default class SaleController {
  async store({ request, response, auth }: HttpContext) {
    const user = auth.user!

    const data = await request.validateUsing(storeSaleValidator)

    if (data.prescriptionId) {
      const prescription = await Prescription.query().where('id', data.prescriptionId).first()

      if (!prescription) {
        return response.notFound({
          message: `Prescription with ID ${data.prescriptionId} not found`,
        })
      }

      if (prescription.status !== 'verified') {
        return response.badRequest({
          message: `Prescription with ID ${data.prescriptionId} is not verified and cannot be used for sale`,
        })
      }
    }

    const mergedQuantities = new Map<string, number>()

    for (const item of data.drugs) {
      mergedQuantities.set(item.drugId, (mergedQuantities.get(item.drugId) ?? 0) + item.quantity)
    }

    const drugIds = Array.from(mergedQuantities.keys())

    const today = DateTime.now().startOf('day')

    try {
      const sale = await db.transaction(async (trx) => {
        const drugs = await Drug.query({ client: trx }).whereIn('id', drugIds).forUpdate()

        const drugMap = new Map(drugs.map((drug) => [drug.id, drug]))
        const drugTypes = new Set(drugs.map((drug) => drug.type))

        const hasPrescriptionDrugs = drugTypes.has('pom')

        if (hasPrescriptionDrugs && !data.prescriptionId) {
          await user.related('auditTrials').create({
            action: 'sale_blocked',
            details: 'Attempted sale of prescription-only medicine (POM) without a prescription',
            category: 'sales',
          })

          throw {
            status: 400,
            message: 'Prescription is required for selling prescription-only medicines (POM)',
          }
        }

        let totalAmount = 0

        const saleItemsData: { drugId: string; quantity: number; unitPrice: number }[] = []

        for (const [drugId, quantity] of mergedQuantities.entries()) {
          const drug = drugMap.get(drugId)

          if (!drug) {
            throw { status: 404, message: `Drug with ID ${drugId} not found` }
          }

          if (drug.expiryDate <= today) {
            await user.related('auditTrials').create({
              action: 'sale_blocked',
              details: `${drug.name} — batch ${drug.batchNumber} expired`,
              category: 'sales',
            })
            throw {
              status: 400,
              message: `${drug.name} (batch ${drug.batchNumber}) is expired and cannot be sold`,
            }
          }

          if (drug.quantity < quantity) {
            throw {
              status: 400,
              message: `Insufficient stock for ${drug.name}. Available: ${drug.quantity}`,
            }
          }

          const unitPrice = drug.pricePerUnit

          totalAmount += quantity * unitPrice

          saleItemsData.push({ drugId: drug.id, quantity, unitPrice })
        }

        const createdSale = await user.related('sales').create(
          {
            prescriptionId: data.prescriptionId ?? null,
            paymentMethod: data.paymentMethod,
            totalAmount,
          },
          { client: trx }
        )

        await createdSale.related('items').createMany(saleItemsData, { client: trx })

        for (const item of saleItemsData) {
          const drug = drugMap.get(item.drugId)!

          drug.useTransaction(trx)

          drug.quantity -= item.quantity

          await drug.save()
        }

        const totalUnits = saleItemsData.reduce((sum, item) => sum + item.quantity, 0)

        await user.related('auditTrials').create(
          {
            action: 'sale_completed',
            details: `S-${createdSale.id} · ${totalUnits} items · ${data.paymentMethod}`,
            category: 'sales',
          },
          { client: trx }
        )

        return createdSale
      })

      return response.created({
        message: 'Sale completed successfully',
        data: sale,
      })
    } catch (error: any) {
      if (error?.status && error?.message) {
        return response.status(error.status).send({ message: error.message })
      }
      throw error
    }
  }
}
