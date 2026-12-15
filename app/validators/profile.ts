import vine from '@vinejs/vine'
import { password } from './user.ts'

export const updateProfileValidator = vine.create({
  isActive: vine.boolean(),
})

export const resetPasswordValidator = vine.create({
  newPassword: password(),
  confirmPassword: vine.string().sameAs('newPassword'),
  signUserOut: vine.boolean().optional(),
})
