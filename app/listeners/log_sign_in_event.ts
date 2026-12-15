import type UserSignedIn from '#events/user_signed_in'
import AuditTrial from '#models/audit_trial'

export default class LogSignInEvent {
  async handle(event: UserSignedIn) {
    await AuditTrial.create({
      userId: event.user.id,
      action: 'signed_in',
      details: `User ${event.user.fullName} signed in.`,
      category: 'session',
    })
  }
}
