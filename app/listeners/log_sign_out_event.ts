import type UserSignedOut from '#events/user_signed_out'
import AuditTrial from '#models/audit_trial'

export default class LogSignOutEvent {
  async handle(event: UserSignedOut) {
    await AuditTrial.create({
      userId: event.user.id,
      action: 'signed_out',
      details: `User ${event.user.fullName} signed out.`,
      category: 'session',
    })
  }
}
