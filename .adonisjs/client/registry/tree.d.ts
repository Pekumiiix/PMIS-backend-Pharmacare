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
    audit: {
      index: typeof routes['audit.audit.index']
      export: typeof routes['audit.audit.export']
    }
  }
  batch: {
    batch: {
      store: typeof routes['batch.batch.store']
      destroy: typeof routes['batch.batch.destroy']
    }
  }
  alert: {
    alert: {
      index: typeof routes['alert.alert.index']
    }
  }
  prescription: {
    prescription: {
      index: typeof routes['prescription.prescription.index']
      store: typeof routes['prescription.prescription.store']
      show: typeof routes['prescription.prescription.show']
      update: typeof routes['prescription.prescription.update']
    }
  }
  dailyReport: {
    dailyReport: {
      summary: typeof routes['daily-report.daily_report.summary']
    }
  }
  sale: {
    sale: {
      store: typeof routes['sale.sale.store']
    }
  }
}
