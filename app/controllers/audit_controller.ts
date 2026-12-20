import AuditTrial from '#models/audit_trial'
import { type HttpContext } from '@adonisjs/http-server'
import { DateTime } from 'luxon'
import { format } from 'fast-csv'
import { auditTrialValidator } from '#validators/audit_trial'
import AuditTrialTransformer from '#transformers/audit_trial_transformer'

export default class AuditController {
  async index({ request, serialize, response }: HttpContext) {
    const { page, filter } = await request.validateUsing(auditTrialValidator, { data: request.qs() })

    const query = AuditTrial.query().orderBy('created_at', 'desc').preload('user')

    if (filter) {
      query.where('category', filter)
    }

    const logs = await query.paginate(page || 1, 100)

    const data = logs.all()
    const metadata = logs.getMeta()

    return response.ok(await serialize(AuditTrialTransformer.paginate(data, metadata)))
  }

  async export({ response }: HttpContext) {
    const logs = await AuditTrial.query().orderBy('created_at', 'desc').preload('user')

    const filename = `audit-trail-${DateTime.now().toFormat('yyyy-MM-dd-HHmm')}.csv`
    response.header('Content-Type', 'text/csv; charset=utf-8')
    response.header('Content-Disposition', `attachment; filename="${filename}"`)

    const csvStream = format({ headers: true })

    for (const log of logs) {
      csvStream.write({
        'Log ID': log.logId,
        'Date & Time': log.createdAt.toFormat('yyyy-MM-dd HH:mm:ss'),
        'User': log.user?.fullName ?? 'System',
        'Role': log.user?.role ?? '—',
        'Category': log.category,
        'Action': log.action,
        'Details': log.details,
      })
    }

    csvStream.end()

    return response.stream(csvStream)
  }
}
