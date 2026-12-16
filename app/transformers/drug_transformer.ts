import { BaseTransformer } from '@adonisjs/core/transformers'
import type Drug from '#models/drug'

export default class DrugTransformer extends BaseTransformer<Drug> {
  toObject() {
    return this.pick(this.resource, [
      'id',
      'name',
      'expiryDate',
      'quantity',
      'batchNumber',
      'type',
      'reorderAt',
    ])
  }
}
