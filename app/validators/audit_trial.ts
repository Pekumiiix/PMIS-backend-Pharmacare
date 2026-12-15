import vine from '@vinejs/vine'

export const auditTrialValidator = vine.create({
  page: vine.number().optional(),
})
