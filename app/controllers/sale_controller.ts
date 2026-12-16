import type { HttpContext } from '@adonisjs/core/http'

export default class SaleController {
  async store({ request, response, auth }: HttpContext) {
    const user = auth.user!
  }
}
