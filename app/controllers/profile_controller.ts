import User from '#models/user'
import UserTransformer from '#transformers/user_transformer'
import { resetPasswordValidator, updateProfileValidator } from '#validators/profile'
import type { HttpContext } from '@adonisjs/core/http'

export default class ProfileController {
  async resetPassword({ auth, request, params }: HttpContext) {
    const user = auth.user!
    const userId = params.id

    if (user.id === userId) {
      return {
        message: "Sorry, you can't reset your own password",
      }
    }

    const { newPassword } = await request.validateUsing(resetPasswordValidator)

    const userToReset = await User.findOrFail(userId)

    userToReset.password = newPassword

    await userToReset.save()

    return {
      message: 'Password reset successfully',
    }
  }

  async update({ auth, request, serialize, params }: HttpContext) {
    const user = auth.user!
    const userId = params.id

    if (user.id === userId) {
      return {
        message: "Sorry, you can't update your own account",
      }
    }

    const { isActive } = await request.validateUsing(updateProfileValidator)

    const userToUpdate = await User.findOrFail(userId)

    userToUpdate.isActive = isActive

    await userToUpdate.save()

    return serialize(UserTransformer.transform(userToUpdate).useVariant('forDetailedView'))
  }

  async destroy({ auth, params }: HttpContext) {
    const user = auth.user!

    const userId = params.id

    if (user.id === userId) {
      return {
        message: 'Sorry, you cannot delete your own account',
      }
    }

    const userToDelete = await User.findOrFail(userId)

    await userToDelete.delete()

    return {
      message: 'Account deleted successfully',
    }
  }
}
