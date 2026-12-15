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
  },
} satisfies SchemaRules
