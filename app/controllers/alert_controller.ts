import Drug from '#models/drug'
import DrugTransformer from '#transformers/drug_transformer'
import type { HttpContext } from '@adonisjs/core/http'

export default class AlertController {
  async index({ response, serialize }: HttpContext) {
    const nearExpiryDrugs = await Drug.query()
      .where('expiry_date', '<=', new Date(Date.now() + 60 * 24 * 60 * 60 * 1000))
      .orderBy('expiry_date', 'asc')

    const lowStockDrugs = await Drug.query()
      .where('quantity', '<=', 'reorder_at')
      .orderBy('quantity', 'asc')

    const expiredDrugs = await Drug.query()
      .where('expiry_date', '<=', new Date())
      .orderBy('expiry_date', 'asc')

    return response.ok(
      serialize({
        nearExpiryDrugs: DrugTransformer.transform(nearExpiryDrugs),
        lowStockDrugs: DrugTransformer.transform(lowStockDrugs),
        expiredDrugs: DrugTransformer.transform(expiredDrugs),
      })
    )
  }
}
