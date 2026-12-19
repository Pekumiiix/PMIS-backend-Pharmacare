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
        router.post('sign-in', [controllers.AccessTokens, 'store'])
      })
      .prefix('auth')
      .as('auth')

    router
      .group(() => {
        router.get('/', [controllers.AccessTokens, 'index'])
        router.post('sign-out', [controllers.AccessTokens, 'destroy'])
      })
      .prefix('account')
      .as('account')
      .use(middleware.auth())

    router
      .group(() => {
        router.get('/', [controllers.User, 'index'])
        router.patch(':id', [controllers.User, 'update'])
        router.delete(':id', [controllers.User, 'destroy'])
        router.post(':id/reset-password', [controllers.User, 'resetPassword'])
      })
      .prefix('users')
      .as('user')
      .use([middleware.auth(), middleware.role({ roles: ['system_admin'] })])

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
