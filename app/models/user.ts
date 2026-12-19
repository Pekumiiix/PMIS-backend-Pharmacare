import { UserSchema } from '#database/schema'
import hash from '@adonisjs/core/services/hash'
import { compose } from '@adonisjs/core/helpers'
import { withAuthFinder } from '@adonisjs/auth/mixins/lucid'
import { type AccessToken, DbAccessTokensProvider } from '@adonisjs/auth/access_tokens'
import { hasMany } from '@adonisjs/lucid/orm'
import AuditTrial from './audit_trial.ts'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import Drug from './drug.ts'
import Prescription from './prescription.ts'
import Sale from './sale.ts'

const AuthFinder = withAuthFinder(() => hash.use('scrypt'), {
  uids: ['username'],
  passwordColumnName: 'password',
})

export default class User extends compose(UserSchema, AuthFinder) {
  static accessTokens = DbAccessTokensProvider.forModel(User)
  declare currentAccessToken?: AccessToken

  @hasMany(() => AuditTrial)
  declare auditTrials: HasMany<typeof AuditTrial>

  @hasMany(() => Drug)
  declare drugs: HasMany<typeof Drug>

  @hasMany(() => Prescription)
  declare prescriptions: HasMany<typeof Prescription>

  @hasMany(() => Sale)
  declare sales: HasMany<typeof Sale>

  get initials() {
    const [first, last] = this.fullName ? this.fullName.split(' ') : this.username
    if (first && last) {
      return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase()
    }
    return `${first.slice(0, 2)}`.toUpperCase()
  }
}
