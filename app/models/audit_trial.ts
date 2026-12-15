import { AuditTrialSchema } from '#database/schema'
import { belongsTo, computed } from '@adonisjs/lucid/orm'
import User from './user.ts'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'

export default class AuditTrial extends AuditTrialSchema {
  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>

  @computed()
  get logId() {
    return `L-${String(this.id).padStart(5, '0')}`
  }
}
