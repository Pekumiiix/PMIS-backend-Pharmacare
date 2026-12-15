import { events } from '#generated/events'
import { listeners } from '#generated/listeners'
import emitter from '@adonisjs/core/services/emitter'

emitter.listen(events.UserSignedIn, [listeners.LogSignInEvent])
emitter.listen(events.UserSignedOut, [listeners.LogSignOutEvent])
