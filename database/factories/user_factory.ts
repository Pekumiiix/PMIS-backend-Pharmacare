import factory from '@adonisjs/lucid/factories'
import User from '#models/user'

export const UserFactory = factory
  .define(User, async ({ faker }) => {
    return {
      fullName: faker.person.fullName(),
      username: 'test1234',
      password: 'Test1234&',
      role: 'system_admin' as const,
    }
  })
  .build()
