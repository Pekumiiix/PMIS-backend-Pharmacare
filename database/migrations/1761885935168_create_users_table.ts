import { USER_ROLES } from '#enums/user_roles'
import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'users'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.uuid('id').primary().defaultTo(this.db.rawQuery('gen_random_uuid()').knexQuery)

      table.string('full_name').nullable()
      table.string('username', 254).notNullable().unique()
      table.string('password').notNullable()
      table.enum('role', USER_ROLES).notNullable()

      table.boolean('is_active').notNullable().defaultTo(true)

      table.timestamp('last_login_at').nullable()

      table.timestamp('created_at', { useTz: true }).notNullable()
      table.timestamp('updated_at', { useTz: true }).nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
