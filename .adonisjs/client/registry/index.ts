/* eslint-disable prettier/prettier */
import type { AdonisEndpoint } from '@tuyau/core/types'
import type { Registry } from './schema.d.ts'
import type { ApiDefinition } from './tree.d.ts'

export type { Route, Path } from './schema.d.ts'

const placeholder: any = {}

const routes = {
  'auth.new_account.store': {
    methods: ["POST"],
    pattern: '/api/v1/auth/signup',
    tokens: [[0,"api"],[0,"v1"],[0,"auth"],[0,"signup"]],
    types: placeholder as Registry['auth.new_account.store']['types'],
  },
  'auth.access_tokens.store': {
    methods: ["POST"],
    pattern: '/api/v1/auth/sign-in',
    tokens: [[0,"api"],[0,"v1"],[0,"auth"],[0,"sign-in"]],
    types: placeholder as Registry['auth.access_tokens.store']['types'],
  },
  'account.access_tokens.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/account',
    tokens: [[0,"api"],[0,"v1"],[0,"account"]],
    types: placeholder as Registry['account.access_tokens.index']['types'],
  },
  'account.access_tokens.destroy': {
    methods: ["POST"],
    pattern: '/api/v1/account/sign-out',
    tokens: [[0,"api"],[0,"v1"],[0,"account"],[0,"sign-out"]],
    types: placeholder as Registry['account.access_tokens.destroy']['types'],
  },
  'user.user.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/users',
    tokens: [[0,"api"],[0,"v1"],[0,"users"]],
    types: placeholder as Registry['user.user.index']['types'],
  },
  'user.user.update': {
    methods: ["PATCH"],
    pattern: '/api/v1/users/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"users"],[1,"id"]],
    types: placeholder as Registry['user.user.update']['types'],
  },
  'user.user.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/users/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"users"],[1,"id"]],
    types: placeholder as Registry['user.user.destroy']['types'],
  },
  'user.user.reset_password': {
    methods: ["POST"],
    pattern: '/api/v1/users/:id/reset-password',
    tokens: [[0,"api"],[0,"v1"],[0,"users"],[1,"id"],[0,"reset-password"]],
    types: placeholder as Registry['user.user.reset_password']['types'],
  },
  'audit.audit.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/audit',
    tokens: [[0,"api"],[0,"v1"],[0,"audit"]],
    types: placeholder as Registry['audit.audit.index']['types'],
  },
  'audit.audit.export': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/audit/export',
    tokens: [[0,"api"],[0,"v1"],[0,"audit"],[0,"export"]],
    types: placeholder as Registry['audit.audit.export']['types'],
  },
  'batch.batch.store': {
    methods: ["POST"],
    pattern: '/api/v1/batch',
    tokens: [[0,"api"],[0,"v1"],[0,"batch"]],
    types: placeholder as Registry['batch.batch.store']['types'],
  },
  'batch.batch.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/batch/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"batch"],[1,"id"]],
    types: placeholder as Registry['batch.batch.destroy']['types'],
  },
  'alert.alert.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/alert',
    tokens: [[0,"api"],[0,"v1"],[0,"alert"]],
    types: placeholder as Registry['alert.alert.index']['types'],
  },
  'prescription.prescription.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/prescription',
    tokens: [[0,"api"],[0,"v1"],[0,"prescription"]],
    types: placeholder as Registry['prescription.prescription.index']['types'],
  },
  'prescription.prescription.store': {
    methods: ["POST"],
    pattern: '/api/v1/prescription',
    tokens: [[0,"api"],[0,"v1"],[0,"prescription"]],
    types: placeholder as Registry['prescription.prescription.store']['types'],
  },
  'prescription.prescription.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/prescription/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"prescription"],[1,"id"]],
    types: placeholder as Registry['prescription.prescription.show']['types'],
  },
  'prescription.prescription.update': {
    methods: ["PATCH"],
    pattern: '/api/v1/prescription/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"prescription"],[1,"id"]],
    types: placeholder as Registry['prescription.prescription.update']['types'],
  },
  'daily-report.daily_report.summary': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/daily-report',
    tokens: [[0,"api"],[0,"v1"],[0,"daily-report"]],
    types: placeholder as Registry['daily-report.daily_report.summary']['types'],
  },
  'sale.sale.store': {
    methods: ["POST"],
    pattern: '/api/v1/sale',
    tokens: [[0,"api"],[0,"v1"],[0,"sale"]],
    types: placeholder as Registry['sale.sale.store']['types'],
  },
} as const satisfies Record<string, AdonisEndpoint>

export { routes }

export const registry = {
  routes,
  $tree: {} as ApiDefinition,
}

declare module '@tuyau/core/types' {
  export interface UserRegistry {
    routes: typeof routes
    $tree: ApiDefinition
  }
}
