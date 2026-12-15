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
  },
} satisfies SchemaRules
