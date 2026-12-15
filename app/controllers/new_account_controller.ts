import User from '#models/user'
import { signupValidator } from '#validators/user'
import type { HttpContext } from '@adonisjs/core/http'

export default class NewAccountController {
  async store({ request }: HttpContext) {
    const { fullName, username, password, role } = await request.validateUsing(signupValidator)

    await User.create({ fullName, username, password, role })

    return {
      message: 'Account created successfully',
    }
  }
}
