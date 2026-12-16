import { DRUG_TYPES } from '#enums/drug_type'
import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'drugs'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.uuid('id').primary().defaultTo(this.db.rawQuery('gen_random_uuid()').knexQuery)

      table.uuid('user_id').notNullable().references('id').inTable('users').onDelete('CASCADE')

      table.string('name').notNullable()
      table.string('batch_number').notNullable()
      table.string('supplier').notNullable()
      table.string('from_order').nullable()

      table.enum('type', DRUG_TYPES).notNullable()

      table.date('expiry_date').notNullable().index()

      table.integer('quantity').notNullable().checkPositive().index()
      table.integer('capsule_quantity').notNullable().checkPositive()
      table.integer('reorder_at').notNullable().defaultTo(20).checkPositive()
      table.integer('price_per_unit').notNullable().checkPositive()

      table.timestamp('created_at')
      table.timestamp('updated_at')

      table.unique(['name', 'batch_number'], {
        indexName: 'drugs_name_batch_number_unique',
        useConstraint: true,
      })
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
