import vine from '@vinejs/vine'

export const storePrescriptionValidator = vine.create({
  patientName: vine.string().minLength(3).maxLength(100),
  patientEmail: vine.string().email(),
  doctorName: vine.string().minLength(3).maxLength(100),
  drugs: vine.array(
    vine.object({
      drugId: vine.string().uuid(),
      quantity: vine.number().positive().min(1),
      dosage: vine.string().nullable(),
    })
  ),
})

export const updatePrescriptionValidator = vine.create({
  status: vine.enum(['verified', 'rejected']),
})
