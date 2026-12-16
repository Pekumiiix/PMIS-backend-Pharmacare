import { PAYMENT_METHODS } from '#enums/payment_method'
import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'sales'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')

      table.uuid('user_id').notNullable().references('id').inTable('users').onDelete('RESTRICT')

      table
        .uuid('prescription_id')
        .nullable()
        .references('id')
        .inTable('prescriptions')
        .onDelete('SET NULL')

      table.enum('payment_method', PAYMENT_METHODS).notNullable()

      table.integer('total_amount').notNullable().checkPositive()

      table.timestamp('created_at')
      table.timestamp('updated_at')

      table.index(['created_at'], 'sales_created_at_index')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
