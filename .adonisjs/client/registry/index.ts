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
    pattern: '/api/v1/auth/login',
    tokens: [[0,"api"],[0,"v1"],[0,"auth"],[0,"login"]],
    types: placeholder as Registry['auth.access_tokens.store']['types'],
  },
  'profile.access_tokens.destroy': {
    methods: ["POST"],
    pattern: '/api/v1/account/logout',
    tokens: [[0,"api"],[0,"v1"],[0,"account"],[0,"logout"]],
    types: placeholder as Registry['profile.access_tokens.destroy']['types'],
  },
  'profile.profile.update': {
    methods: ["PATCH"],
    pattern: '/api/v1/account/profile/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"account"],[0,"profile"],[1,"id"]],
    types: placeholder as Registry['profile.profile.update']['types'],
  },
  'profile.profile.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/account/profile/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"account"],[0,"profile"],[1,"id"]],
    types: placeholder as Registry['profile.profile.destroy']['types'],
  },
  'profile.profile.reset_password': {
    methods: ["POST"],
    pattern: '/api/v1/account/profile/:id/reset-password',
    tokens: [[0,"api"],[0,"v1"],[0,"account"],[0,"profile"],[1,"id"],[0,"reset-password"]],
    types: placeholder as Registry['profile.profile.reset_password']['types'],
  },
  'audit.export': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/audit-trail/export',
    tokens: [[0,"api"],[0,"v1"],[0,"audit-trail"],[0,"export"]],
    types: placeholder as Registry['audit.export']['types'],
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
