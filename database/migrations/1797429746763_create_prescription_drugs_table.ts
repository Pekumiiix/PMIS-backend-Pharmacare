import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'prescription_drugs'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.uuid('id').primary().defaultTo(this.db.rawQuery('gen_random_uuid()').knexQuery)

      table
        .uuid('prescription_id')
        .notNullable()
        .references('id')
        .inTable('prescriptions')
        .onDelete('CASCADE')

      table.uuid('drug_id').notNullable().references('id').inTable('drugs').onDelete('RESTRICT')

      table.integer('quantity').notNullable().checkPositive()

      table.string('dosage').nullable()

      table.timestamp('created_at')
      table.timestamp('updated_at')

      table.unique(['prescription_id', 'drug_id'])
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
