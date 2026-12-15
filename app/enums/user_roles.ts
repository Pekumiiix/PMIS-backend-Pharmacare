export const USER_ROLES = ['cashier', 'pharmacist', 'store_manager', 'system_admin'] as const

export type RoleType = (typeof USER_ROLES)[number]
