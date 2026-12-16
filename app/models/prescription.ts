import { PrescriptionSchema } from '#database/schema'
import { belongsTo, manyToMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, ManyToMany } from '@adonisjs/lucid/types/relations'
import User from './user.ts'
import Drug from './drug.ts'

export default class Prescription extends PrescriptionSchema {
  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>

  @manyToMany(() => Drug, {
    pivotTable: 'prescription_drugs',
    pivotColumns: ['quantity', 'dosage'],
    pivotTimestamps: true,
  })
  declare drugs: ManyToMany<typeof Drug>
}
