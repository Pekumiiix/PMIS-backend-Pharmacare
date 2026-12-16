import Drug from '#models/drug'
import { newBatchValidator } from '#validators/batch'
import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'

export default class BatchController {
  async store({ request, response, auth }: HttpContext) {
    const user = auth.user!

    const data = await request.validateUsing(newBatchValidator)

    await db.transaction(async (trx) => {
      await user.related('drugs').create(data, { client: trx })

      await user.related('auditTrials').create(
        {
          action: 'batch_added',
          details: `Batch ${data.name} (${data.batchNumber}) added`,
          category: 'stock',
        },
        { client: trx }
      )
    })

    return response.created({ message: 'Batch created successfully' })
  }

  async destroy({ response, auth, params }: HttpContext) {
    const user = auth.user!

    const batchId = params.id

    const batch = await Drug.findByOrFail(batchId)

    await db.transaction(async (trx) => {
      batch.useTransaction(trx)

      await batch.delete()

      await user.related('auditTrials').create(
        {
          action: 'batch_removed',
          details: `Batch ${batch.name} (${batch.batchNumber}) removed`,
          category: 'stock',
        },
        { client: trx }
      )
    })

    return response.ok({ message: 'Batch removed successfully' })
  }
}
