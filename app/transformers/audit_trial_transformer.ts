import { BaseTransformer } from '@adonisjs/core/transformers'
import type AuditTrial from '#models/audit_trial'

export default class AuditTrialTransformer extends BaseTransformer<AuditTrial> {
  toObject() {
    const baseData = this.pick(this.resource, [
      'logId',
      'action',
      'details',
      'category',
      'createdAt',
      'updatedAt',
    ])

    return {
      ...baseData,
      user: this.resource.user
        ? {
            id: this.resource.user.id,
            fullName: this.resource.user.fullName,
            role: this.resource.user.role,
          }
        : null,
    }
  }
}
