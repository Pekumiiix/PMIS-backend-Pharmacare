// database/migrations/xxxx_create_sale_items_table.ts
import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'sale_items'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.uuid('id').primary().defaultTo(this.db.rawQuery('gen_random_uuid()').knexQuery)

      table
        .integer('sale_id')
        .unsigned()
        .notNullable()
        .references('id')
        .inTable('sales')
        .onDelete('CASCADE')

      table.uuid('drug_id').notNullable().references('id').inTable('drugs').onDelete('RESTRICT')

      table.integer('quantity').notNullable().checkPositive()

      table.integer('unit_price').notNullable().checkPositive()

      table.timestamp('created_at')
      table.timestamp('updated_at')

      table.unique(['sale_id', 'drug_id'])
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
