import type { HttpContext } from '@adonisjs/core/http'

import { storePrescriptionValidator, updatePrescriptionValidator } from '#validators/prescription'
import db from '@adonisjs/lucid/services/db'
import Prescription from '#models/prescription'
import PrescriptionTransformer from '#transformers/prescription_transformer'

export default class PrescriptionController {
  async index({ response, serialize, auth }: HttpContext) {
    const user = auth.user!

    const query = user.related('prescriptions').query().preload('drugs')

    const pendingPrescriptions = await query.clone().where('status', 'pending')
    const checkedPrescriptions = await query.clone().whereNot('status', 'pending')

    return response.ok(
      serialize({
        pendingPrescriptions: PrescriptionTransformer.transform(pendingPrescriptions),
        checkedPrescriptions: PrescriptionTransformer.transform(checkedPrescriptions),
      })
    )
  }

  async show({ response, serialize, params }: HttpContext) {
    const prescriptionId = params.id

    const prescription = await Prescription.query()
      .where('id', prescriptionId)
      .preload('drugs')
      .preload('user')
      .firstOrFail()

    return response.ok(
      serialize(PrescriptionTransformer.transform(prescription).useVariant('forDetailedView'))
    )
  }

  async store({ request, response, auth }: HttpContext) {
    const user = auth.user!

    const data = await request.validateUsing(storePrescriptionValidator)

    await db.transaction(async (trx) => {
      const prescription = await user.related('prescriptions').create(
        {
          patientName: data.patientName,
          patientEmail: data.patientEmail,
          doctorName: data.doctorName,
        },
        { client: trx }
      )

      const drugsPivotData = data.drugs.reduce<
        Record<string, { quantity: number; dosage: string | null }>
      >((acc, drug) => {
        acc[drug.drugId] = {
          quantity: drug.quantity,
          dosage: drug.dosage ?? null,
        }
        return acc
      }, {})

      await prescription.related('drugs').attach(drugsPivotData, trx)

      await user.related('auditTrials').create(
        {
          action: 'prescriprion_entered',
          details: `Created prescription for ${data.patientName}`,
          category: 'prescription',
        },
        { client: trx }
      )
    })

    return response.created({ message: 'Prescription created successfully' })
  }

  async update({ request, response, params, auth }: HttpContext) {
    const user = auth.user!

    const prescriptionId = params.id

    const { status } = await request.validateUsing(updatePrescriptionValidator)

    const prescription = await Prescription.findOrFail(prescriptionId)

    await db.transaction(async (trx) => {
      prescription.useTransaction(trx)
      prescription.status = status

      await prescription.save()

      await user.related('auditTrials').create(
        {
          action: status === 'verified' ? 'prescription_verified' : 'prescription_rejected',
          details: `Prescription ${prescription.id} status updated to ${status}`,
          category: 'prescription',
        },
        { client: trx }
      )
    })

    return response.ok({ message: 'Prescription status updated successfully' })
  }
}
