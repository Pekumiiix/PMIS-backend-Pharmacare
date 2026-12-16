import { type RoleType } from '#enums/user_roles'
import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'

export default class RoleMiddleware {
  async handle(ctx: HttpContext, next: NextFn, options: { roles: RoleType[] }) {
    /**
     * Middleware logic goes here (before the next call)
     */
    const user = ctx.auth.user

    if (!user) {
      return ctx.response.unauthorized({ message: 'You must be logged in to access this resource' })
    }

    if (!options.roles.includes(user.role)) {
      return ctx.response.forbidden({
        message: 'You do not have permission to perform this action',
      })
    }

    /**
     * Call next method in the pipeline and return its output
     */
    const output = await next()
    return output
  }
}
