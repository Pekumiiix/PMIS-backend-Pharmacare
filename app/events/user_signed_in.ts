import type User from '#models/user'
import { BaseEvent } from '@adonisjs/core/events'

export default class UserSignedIn extends BaseEvent {
  /**
   * Accept event data as constructor parameters
   */
  constructor(public user: User) {
    super()
  }
}
