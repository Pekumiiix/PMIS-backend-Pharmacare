import { AUDIT_CATEGORIES } from '#enums/audit_category'
import vine from '@vinejs/vine'

export const auditTrialValidator = vine.create({
  page: vine.number().optional(),
  filter: vine.enum(AUDIT_CATEGORIES).optional(),
})
