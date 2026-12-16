export const PRESCRIPTION_STATUS = ['pending', 'verified', 'rejected'] as const

export type PrescriptionStatus = (typeof PRESCRIPTION_STATUS)[number]
