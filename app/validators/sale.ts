import vine from '@vinejs/vine'

export const storeSaleValidator = vine.create({
  prescriptionId: vine.string().uuid().nullable(),
  paymentMethod: vine.enum(['cash', 'card', 'insurance']),
  drugs: vine.array(
    vine.object({
      drugId: vine.string().uuid(),
      quantity: vine.number().positive().min(1),
    })
  ),
})
