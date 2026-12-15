/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  auth: {
    newAccount: {
      store: typeof routes['auth.new_account.store']
    }
    accessTokens: {
      store: typeof routes['auth.access_tokens.store']
    }
  }
  profile: {
    accessTokens: {
      destroy: typeof routes['profile.access_tokens.destroy']
    }
    profile: {
      update: typeof routes['profile.profile.update']
      destroy: typeof routes['profile.profile.destroy']
      resetPassword: typeof routes['profile.profile.reset_password']
    }
  }
  audit: {
    export: typeof routes['audit.export']
  }
}
