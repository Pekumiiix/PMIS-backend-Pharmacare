export const PAYMENT_METHODS = ['cash', 'card', 'insurance'] as const

export type PaymentMethod = (typeof PAYMENT_METHODS)[number]
