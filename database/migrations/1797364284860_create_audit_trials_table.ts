import { AUDIT_ACTIONS } from '#enums/audit_action'
import { AUDIT_CATEGORIES } from '#enums/audit_category'
import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'audit_trials'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')

      table
        .uuid('user_id')
        .notNullable()
        .unsigned()
        .references('id')
        .inTable('users')
        .onDelete('CASCADE')

      table.string('details').notNullable()
      table.enum('action', AUDIT_ACTIONS).notNullable()
      table.enum('category', AUDIT_CATEGORIES).notNullable()

      table.timestamp('updated_at', { useTz: true }).nullable()
      table.timestamp('created_at', { useTz: true }).notNullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
