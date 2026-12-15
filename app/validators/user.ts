import { USER_ROLES } from '#enums/user_roles'
import vine from '@vinejs/vine'

/**
 * Shared rules for username and password.
 */
const username = () => vine.string().maxLength(32)
export const password = () =>
  vine
    .string()
    .minLength(8)
    .maxLength(32)
    .regex(/[a-z]/)
    .regex(/[A-Z]/)
    .regex(/[0-9]/)
    .regex(/[^a-zA-Z0-9]/)

/**
 * Validator to use when creating a new user account
 */
export const signupValidator = vine.create({
  fullName: vine
    .string()
    .trim()
    .minLength(1)
    .maxLength(64)
    .regex(/^\S+\s+\S+$/),
  username: username().unique({ table: 'users', column: 'username' }),
  role: vine.enum(USER_ROLES),
  password: password(),
})

/**
 * Validator to use before validating user credentials
 * during login
 */
export const loginValidator = vine.create({
  username: username(),
  password: password(),
})
