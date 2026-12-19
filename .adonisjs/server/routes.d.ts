import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'auth.new_account.store': { paramsTuple?: []; params?: {} }
    'auth.access_tokens.store': { paramsTuple?: []; params?: {} }
    'account.access_tokens.index': { paramsTuple?: []; params?: {} }
    'account.access_tokens.destroy': { paramsTuple?: []; params?: {} }
    'user.user.index': { paramsTuple?: []; params?: {} }
    'user.user.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'user.user.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'user.user.reset_password': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'audit.audit.index': { paramsTuple?: []; params?: {} }
    'audit.audit.export': { paramsTuple?: []; params?: {} }
    'batch.batch.store': { paramsTuple?: []; params?: {} }
    'batch.batch.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'alert.alert.index': { paramsTuple?: []; params?: {} }
    'prescription.prescription.index': { paramsTuple?: []; params?: {} }
    'prescription.prescription.store': { paramsTuple?: []; params?: {} }
    'prescription.prescription.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'prescription.prescription.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'daily-report.daily_report.summary': { paramsTuple?: []; params?: {} }
    'sale.sale.store': { paramsTuple?: []; params?: {} }
  }
  GET: {
    'account.access_tokens.index': { paramsTuple?: []; params?: {} }
    'user.user.index': { paramsTuple?: []; params?: {} }
    'audit.audit.index': { paramsTuple?: []; params?: {} }
    'audit.audit.export': { paramsTuple?: []; params?: {} }
    'alert.alert.index': { paramsTuple?: []; params?: {} }
    'prescription.prescription.index': { paramsTuple?: []; params?: {} }
    'prescription.prescription.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'daily-report.daily_report.summary': { paramsTuple?: []; params?: {} }
  }
  HEAD: {
    'account.access_tokens.index': { paramsTuple?: []; params?: {} }
    'user.user.index': { paramsTuple?: []; params?: {} }
    'audit.audit.index': { paramsTuple?: []; params?: {} }
    'audit.audit.export': { paramsTuple?: []; params?: {} }
    'alert.alert.index': { paramsTuple?: []; params?: {} }
    'prescription.prescription.index': { paramsTuple?: []; params?: {} }
    'prescription.prescription.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'daily-report.daily_report.summary': { paramsTuple?: []; params?: {} }
  }
  POST: {
    'auth.new_account.store': { paramsTuple?: []; params?: {} }
    'auth.access_tokens.store': { paramsTuple?: []; params?: {} }
    'account.access_tokens.destroy': { paramsTuple?: []; params?: {} }
    'user.user.reset_password': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'batch.batch.store': { paramsTuple?: []; params?: {} }
    'prescription.prescription.store': { paramsTuple?: []; params?: {} }
    'sale.sale.store': { paramsTuple?: []; params?: {} }
  }
  PATCH: {
    'user.user.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'prescription.prescription.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  DELETE: {
    'user.user.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'batch.batch.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}