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
      .use(middleware.requireSystemAdminRole())

    router
      
        .group(() => {
        
        router.get('au
      dit-trail/ex
      port', [controllers.Aud
      it, 'export'])
      })
      .prefix('audit')
      .as('audit')
      .use(middleware.auth())
      .use(middleware.requireSystemAdminRole())
  })
  .prefix('/api/v1')
