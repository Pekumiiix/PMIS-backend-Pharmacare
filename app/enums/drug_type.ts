export const DRUG_TYPES = ['otc', 'pom'] as const

export type DrugType = (typeof DRUG_TYPES)[number]
