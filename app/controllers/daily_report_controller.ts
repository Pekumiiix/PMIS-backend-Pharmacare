import db from '@adonisjs/lucid/services/db'
import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'

export default class DailyReportController {
  async summary({ response }: HttpContext) {
    const startOfToday = DateTime.now().startOf('day').toSQL()!
    const endOfToday = DateTime.now().endOf('day').toSQL()!
    const startOfYesterday = DateTime.now().minus({ days: 1 }).startOf('day').toSQL()!
    const endOfYesterday = DateTime.now().minus({ days: 1 }).endOf('day').toSQL()!

    const [
      todayTotals,
      yesterdayTotals,
      itemsSoldRow,
      pomSalesRow,
      blockedExpiredRow,
      salesByHour,
      topSellers,
      byStaffMember,
    ] = await Promise.all([
      // 1. Takings & total sales count today
      db
        .from('sales')
        .whereBetween('created_at', [startOfToday, endOfToday])
        .select(
          db.raw('COALESCE(SUM(total_amount), 0)::int as takings'),
          db.raw('COUNT(*)::int as sales_count')
        )
        .first(),

      // 2. Takings yesterday (for the % comparison)
      db
        .from('sales')
        .whereBetween('created_at', [startOfYesterday, endOfYesterday])
        .select(db.raw('COALESCE(SUM(total_amount), 0)::int as takings'))
        .first(),

      // 3. Total items (units) sold today
      db
        .from('sale_items')
        .join('sales', 'sale_items.sale_id', 'sales.id')
        .whereBetween('sales.created_at', [startOfToday, endOfToday])
        .select(db.raw('COALESCE(SUM(sale_items.quantity), 0)::int as total_units'))
        .first(),

      // 4. POM sales count today (sales linked to a prescription)
      db
        .from('sales')
        .whereBetween('created_at', [startOfToday, endOfToday])
        .whereNotNull('prescription_id')
        .select(db.raw('COUNT(*)::int as count'))
        .first(),

      // 5. Blocked (expired) attempts today from audit_trials
      db
        .from('audit_trials')
        .where('action', 'sale_blocked')
        .where('details', 'like', '%expired%')
        .whereBetween('created_at', [startOfToday, endOfToday])
        .select(db.raw('COUNT(*)::int as count'))
        .first(),

      // 6. Sales by hour (e.g. 8..17)
      db
        .from('sales')
        .whereBetween('created_at', [startOfToday, endOfToday])
        .select(
          db.raw('EXTRACT(HOUR FROM created_at)::int as hour'),
          db.raw('COALESCE(SUM(total_amount), 0)::int as takings'),
          db.raw('COUNT(*)::int as sales_count')
        )
        .groupByRaw('EXTRACT(HOUR FROM created_at)')
        .orderBy('hour', 'asc'),

      // 7. Top sellers today
      db
        .from('sale_items')
        .join('sales', 'sale_items.sale_id', 'sales.id')
        .join('drugs', 'sale_items.drug_id', 'drugs.id')
        .whereBetween('sales.created_at', [startOfToday, endOfToday])
        .select(
          'drugs.name',
          'drugs.type',
          db.raw('SUM(sale_items.quantity)::int as units'),
          db.raw('SUM(sale_items.quantity * sale_items.unit_price)::int as takings')
        )
        .groupBy('drugs.name', 'drugs.type')
        .orderBy('units', 'desc')
        .limit(5),

      // 8. Breakdown by staff member today
      db
        .from('sales')
        .join('users', 'sales.user_id', 'users.id')
        .whereBetween('sales.created_at', [startOfToday, endOfToday])
        .select(
          'users.id',
          'users.full_name as name',
          'users.role',
          db.raw('COUNT(sales.id)::int as sales_count'),
          db.raw('COALESCE(SUM(sales.total_amount), 0)::int as takings')
        )
        .groupBy('users.id', 'users.full_name', 'users.role')
        .orderBy('takings', 'desc'),
    ])

    const todayTakings = todayTotals?.takings ?? 0
    const yesterdayTakings = yesterdayTotals?.takings ?? 0

    const percentChange =
      yesterdayTakings > 0
        ? Number((((todayTakings - yesterdayTakings) / yesterdayTakings) * 100).toFixed(1))
        : null

    return response.ok({
      data: {
        takings: todayTakings,
        yesterdayTakings,
        percentChange,
        salesCount: todayTotals?.sales_count ?? 0,
        itemsSold: itemsSoldRow?.total_units ?? 0,
        pomSalesCount: pomSalesRow?.count ?? 0,
        blockedExpiredCount: blockedExpiredRow?.count ?? 0,
        salesByHour,
        topSellers,
        byStaffMember,
      },
    })
  }
}
