import { type SchemaRules } from '@adonisjs/lucid/types/schema_generator'

export default {
  tables: {
    users: {
      columns: {
        role: {
          decorators: [{ name: '@column' }],
          tsType: 'RoleType',
          imports: [{ source: '#enums/user_roles', typeImports: ['RoleType'] }],
        },
      },
    },
    audit_trials: {
      columns: {
        category: {
          decorators: [{ name: '@column' }],
          tsType: 'AuditCategory',
          imports: [{ source: '#enums/audit_category', typeImports: ['AuditCategory'] }],
        },
        action: {
          decorators: [{ name: '@column' }],
          tsType: 'AuditAction',
          imports: [{ source: '#enums/audit_action', typeImports: ['AuditAction'] }],
        },
      },
    },
    drugs: {
      columns: {
        type: {
          decorators: [{ name: '@column' }],
          tsType: 'DrugType',
          imports: [{ source: '#enums/drug_type', typeImports: ['DrugType'] }],
        },
      },
    },
    prescriptions: {
      columns: {
        status: {
          decorators: [{ name: '@column' }],
          tsType: 'PrescriptionStatus',
          imports: [{ source: '#enums/prescription_status', typeImports: ['PrescriptionStatus'] }],
        },
      },
    },
    sales: {
      columns: {
        paymentMethod: {
          decorators: [{ name: '@column' }],
          tsType: 'PaymentMethod',
          imports: [{ source: '#enums/payment_method', typeImports: ['PaymentMethod'] }],
        },
      },
    },
  },
} satisfies SchemaRules
