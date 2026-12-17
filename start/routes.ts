/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'
import { controllers } from '#generated/controllers'

router.get('/', () => {
  return { hello: 'world' }
})

router
  .group(() => {
    router
      .group(() => {
        router.post('signup', [controllers.NewAccount, 'store'])
        router.post('login', [controllers.AccessTokens, 'store'])
      })
      .prefix('auth')
      .as('auth')

    router
      .group(() => {
        router.post('logout', [controllers.AccessTokens, 'destroy'])

        router.patch('profile/:id', [controllers.Profile, 'update'])
        router.delete('profile/:id', [controllers.Profile, 'destroy'])

        router.post('profile/:id/reset-password', [controllers.Profile, 'resetPassword'])
      })
      .prefix('account')
      .as('profile')
      .use(middleware.auth())
      .use(middleware.role({ roles: ['system_admin'] }))

    router
      .group(() => {
        router.get('/', [controllers.Audit, 'index'])
        router.get('export', [controllers.Audit, 'export'])
      })
      .prefix('audit')
      .as('audit')
      .use(middleware.auth())
      .use(middleware.role({ roles: ['system_admin'] }))

    router
      .group(() => {
        router.post('/', [controllers.Batch, 'store'])

        router.delete(':id', [controllers.Batch, 'destroy'])
      })
      .prefix('batch')
      .as('batch')
      .use(middleware.auth())
      .use(middleware.role({ roles: ['store_manager'] }))

    router
      .group(() => {
        router.get('/', [controllers.Alert, 'index'])
      })
      .prefix('alert')
      .as('alert')
      .use(middleware.auth())
      .use(middleware.role({ roles: ['store_manager'] }))

    router
      .group(() => {
        router
          .group(() => {
            router.get('/', [controllers.Prescription, 'index'])
            router.post('/', [controllers.Prescription, 'store'])

            router.get(':id', [controllers.Prescription, 'show'])
          })
          .use(middleware.role({ roles: ['pharmacist', 'cashier'] }))
        router
          .patch(':id', [controllers.Prescription, 'update'])
          .use(middleware.role({ roles: ['pharmacist'] }))
      })
      .prefix('prescription')
      .as('prescription')
      .use(middleware.auth())

    router
      .group(() => {
        router.get('/', [controllers.DailyReport, 'summary'])
      })
      .prefix('daily-report')
      .as('daily-report')
      .use(middleware.auth())
      .use(middleware.role({ roles: ['store_manager'] }))

    router
      .group(() => {
        router.post('/', [controllers.Sale, 'store'])
      })
      .prefix('sale')
      .as('sale')
      .use(middleware.auth())
      .use(middleware.role({ roles: ['cashier'] }))
  })
  .prefix('/api/v1')
