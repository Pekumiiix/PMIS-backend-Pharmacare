import { PRESCRIPTION_STATUS } from '#enums/prescription_status'
import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'prescriptions'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.uuid('id').primary().defaultTo(this.db.rawQuery('gen_random_uuid()').knexQuery)

      table.uuid('user_id').notNullable().references('id').inTable('users').onDelete('RESTRICT')

      table.string('patient_name').notNullable()
      table.string('patient_email').notNullable()
      table.string('doctor_name').notNullable()

      table.enum('status', PRESCRIPTION_STATUS).notNullable().defaultTo('pending')

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
