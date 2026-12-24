export const AUDIT_ACTIONS = [
  'sale_completed',
  'sale_blocked',
  'batch_added',
  'prescriprion_entered',
  'prescription_verified',
  'order_placed',
  'signed_in',
  'signed_out',
  'batch_removed',
  'user_deactivated',
  'user_activated',
  'user_deleted',
  'user_created',
  'prescription_rejected',
  'scheduled_backup',
  'password_reset',
] as const

export type AuditAction = (typeof AUDIT_ACTIONS)[number]
