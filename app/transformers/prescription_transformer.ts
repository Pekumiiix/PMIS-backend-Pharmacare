import { BaseTransformer } from '@adonisjs/core/transformers'
import type Prescription from '#models/prescription'

export default class PrescriptionTransformer extends BaseTransformer<Prescription> {
  toObject() {
    const baseData = this.pick(this.resource, ['id', 'patientName'])

    return {
      ...baseData,
      drugs: this.resource.drugs.map((drug) => ({
        id: drug.id,
        name: drug.name,
        quantity: drug.$extras.pivot_quantity,
      })),
    }
  }

  async forDetailedView() {
    const baseData = this.pick(this.resource, [
      'id',
      'patientName',
      'patientEmail',
      'doctorName',
      'status',
      'createdAt',
      'updatedAt',
    ])

    return {
      ...baseData,
      drugs: this.resource.drugs.map((drug) => ({
        id: drug.id,
        name: drug.name,
        quantity: drug.$extras.pivot_quantity,
        dosage: drug.$extras.pivot_dosage,
        expiryDate: drug.expiryDate,
      })),
      createdBy: this.resource.user
        ? {
            id: this.resource.user.id,
            fullName: this.resource.user.fullName,
          }
        : null,
    }
  }
}
