import { DRUG_TYPES } from '#enums/drug_type'
import vine from '@vinejs/vine'

export const newBatchValidator = vine.create({
  name: vine.string().minLength(3).maxLength(255),
  type: vine.enum(DRUG_TYPES),
  batchNumber: vine.string().minLength(3).maxLength(255),
  supplier: vine.string().minLength(3).maxLength(255),
  fromOrder: vine.string().nullable(),
  expiryDate: vine.date(),
  quantity: vine.number().withoutDecimals().positive().min(1),
  capsuleQuantity: vine.number().withoutDecimals().positive().min(1),
  reorderAt: vine.number().withoutDecimals().positive().min(1),
  pricePerUnit: vine.number().positive(),
})
