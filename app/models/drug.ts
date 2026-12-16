import { DrugSchema } from '#database/schema'
import { belongsTo } from '@adonisjs/lucid/orm'
import User from './user.ts'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'

export default class Drug extends DrugSchema {
  @belongsTo(() => User)
  declare createdBy: BelongsTo<typeof User>
}
