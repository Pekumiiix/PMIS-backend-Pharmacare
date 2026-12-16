import { SaleSchema } from '#database/schema'
import { belongsTo, computed, hasMany } from '@adonisjs/lucid/orm'
import User from './user.ts'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import SaleItem from './sale_item.ts'

export default class Sale extends SaleSchema {
  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>

  @hasMany(() => SaleItem)
  declare items: HasMany<typeof SaleItem>

  @computed()
  get saleCode() {
    return `S-${String(this.id).padStart(5, '0')}`
  }
}
