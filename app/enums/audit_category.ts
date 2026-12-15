export const AUDIT_CATEGORIES = [
  'sales',
  'stock',
  'prescription',
  'user',
  'system',
  'session',
] as const

export type AuditCategory = (typeof AUDIT_CATEGORIES)[number]
