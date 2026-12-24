import User from '#models/user'
import UserTransformer from '#transformers/user_transformer'
import { resetPasswordValidator, updateProfileValidator } from '#validators/profile'
import { signupValidator } from '#validators/user'
import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'

export default class UserController {
  async index({ serialize, response }: HttpContext) {
    const users = await User.query()

    return response.ok(
      await serialize({
        users: UserTransformer.transform(users).useVariant('forDetailedView'),
      })
    )
  }

  async store({ request, response, auth }: HttpContext) {
    const user = auth.user!

    const { fullName, username, password, role } = await request.validateUsing(signupValidator)

    await User.create({ fullName, username, password, role })

    await user.related('auditTrials').create({
      action: 'user_created',
      details: `User ${username} (${role}) was created`,
      category: 'user',
    })

    return response.created({
      message: 'Account created successfully',
    })
  }

  async resetPassword({ auth, request, params, response }: HttpContext) {
    const user = auth.user!

    const userId = params.id

    if (user.id === userId) {
      return response.badRequest({
        message: "Sorry, you can't reset your own password",
      })
    }

    const { newPassword, signUserOut } = await request.validateUsing(resetPasswordValidator)

    const userToReset = await User.findOrFail(userId)

    await db.transaction(async (trx) => {
      userToReset.useTransaction(trx)
      userToReset.password = newPassword
      await userToReset.save()

      await user.related('auditTrials').create(
        {
          action: 'password_reset',
          details: `${userToReset.username} (${userToReset.role})${signUserOut ? ' · signed out' : ''}`,
          category: 'user',
        },
        { client: trx }
      )

      if (signUserOut) {
        await trx.from('auth_access_tokens').where('tokenable_id', userToReset.id).delete()
      }
    })

    return response.ok({
      message: 'Password reset successfully',
    })
  }

  async update({ auth, request, serialize, params, response }: HttpContext) {
    const user = auth.user!
    const userId = params.id

    if (user.id === userId) {
      return response.badRequest({
        message: "Sorry, you can't update your own account",
      })
    }

    const { isActive } = await request.validateUsing(updateProfileValidator)

    const userToUpdate = await User.findOrFail(userId)

    await db.transaction(async (trx) => {
      userToUpdate.useTransaction(trx)
      userToUpdate.isActive = isActive

      await userToUpdate.save()

      await user.related('auditTrials').create(
        {
          action: isActive ? 'user_activated' : 'user_deactivated',
          details: `User ${userToUpdate.username} (${userToUpdate.role})`,
          category: 'user',
        },
        { client: trx }
      )

      if (!isActive) {
        await trx.from('auth_access_tokens').where('tokenable_id', userToUpdate.id).delete()
      }
    })

    return response.ok(
      await serialize(UserTransformer.transform(userToUpdate).useVariant('forDetailedView'))
    )
  }

  async destroy({ auth, params, response }: HttpContext) {
    const user = auth.user!

    const userId = params.id

    if (user.id === userId) {
      return {
        message: 'Sorry, you cannot delete your own account',
      }
    }

    const userToDelete = await User.findOrFail(userId)

    await db.transaction(async (trx) => {
      userToDelete.useTransaction(trx)
      await userToDelete.delete()

      await user.related('auditTrials').create(
        {
          action: 'user_deleted',
          details: `User ${userToDelete.username} (${userToDelete.role})`,
          category: 'user',
        },
        { client: trx }
      )
    })

    return response.ok({
      message: 'User deleted successfully',
    })
  }
}
