import User from '#models/user'
import { loginValidator } from '#validators/user'
import type { HttpContext } from '@adonisjs/core/http'
import UserTransformer from '#transformers/user_transformer'
import { events } from '#generated/events'

export default class AccessTokensController {
  async index({ auth, response, serialize }: HttpContext) {
    const user = auth.user!

    return response.ok(await serialize(UserTransformer.transform(user)))
  }

  async store({ request, serialize, response }: HttpContext) {
    const { username, password } = await request.validateUsing(loginValidator)

    const user = await User.verifyCredentials(username, password)
    const token = await User.accessTokens.create(user)

    events.UserSignedIn.dispatch(user)

    return response.ok(
      await serialize({
        user: UserTransformer.transform(user),
        token: token.value!.release(),
      })
    )
  }

  async destroy({ auth, response }: HttpContext) {
    const user = auth.getUserOrFail()

    if (user.currentAccessToken) {
      await User.accessTokens.delete(user, user.currentAccessToken.identifier)
    }

    events.UserSignedOut.dispatch(user)

    return response.ok({
      message: 'Signed out successfully',
    })
  }
}
