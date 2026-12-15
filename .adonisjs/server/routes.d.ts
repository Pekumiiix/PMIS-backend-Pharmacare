import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'auth.new_account.store': { paramsTuple?: []; params?: {} }
    'auth.access_tokens.store': { paramsTuple?: []; params?: {} }
    'profile.access_tokens.destroy': { paramsTuple?: []; params?: {} }
    'profile.profile.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'profile.profile.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'profile.profile.reset_password': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'audit.export': { paramsTuple?: []; params?: {} }
  }
  GET: {
    'audit.export': { paramsTuple?: []; params?: {} }
  }
  HEAD: {
    'audit.export': { paramsTuple?: []; params?: {} }
  }
  POST: {
    'auth.new_account.store': { paramsTuple?: []; params?: {} }
    'auth.access_tokens.store': { paramsTuple?: []; params?: {} }
    'profile.access_tokens.destroy': { paramsTuple?: []; params?: {} }
    'profile.profile.reset_password': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  PATCH: {
    'profile.profile.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  DELETE: {
    'profile.profile.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}