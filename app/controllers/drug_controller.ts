import type { HttpContext } from '@adonisjs/core/http'

export default class DrugController {
  async order({ request, response, auth }: HttpContext) {
    const user = auth.user!
  }
}
