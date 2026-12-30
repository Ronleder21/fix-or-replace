import { isPhone } from './technicianRequest.js'

// Both forms always open empty
export const emptyLogin = { email: '', password: '', remember: false }
export const emptyRegistration = { name: '', email: '', password: '', confirm: '', terms: false }

function getEmailError(email) {
  if (!email.trim()) return 'כתבו כתובת אימייל.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return 'האימייל לא תקין. לדוגמה: name@example.com'
  return undefined
}

function isPasswordValid(password) {
  return password.length >= 8 && /\d/.test(password)
}

// 0 for an empty password, 1 when it is not good enough yet, and up to 4
export function getPasswordStrength(password) {
  if (!password) return 0
  if (!isPasswordValid(password)) return 1
  const isLong = password.length >= 12
  const isMixed = /[^\p{L}\d]/u.test(password) || (/[a-z]/.test(password) && /[A-Z]/.test(password))
  return 2 + Number(isLong) + Number(isMixed)
}

// Each function returns a message for every field that has to be fixed.
export function getLoginErrors({ email, password }) {
  const errors = {}
  const emailError = getEmailError(email)
  if (emailError) errors.email = emailError
  if (!password) errors.password = 'כתבו סיסמה.'
  return errors
}

export function getNewPasswordErrors({ password, confirm }) {
  const errors = {}
  if (!password) errors.password = 'בחרו סיסמה.'
  else if (!isPasswordValid(password)) errors.password = 'הסיסמה צריכה לפחות 8 תווים, כולל ספרה.'
  if (!confirm) errors.confirm = 'כתבו את הסיסמה שוב.'
  else if (confirm !== password) errors.confirm = 'הסיסמאות לא זהות.'
  return errors
}

export function getRegistrationErrors({ name, email, password, confirm, terms }) {
  const errors = {}
  if (name.trim().length < 2) errors.name = 'כתבו שם מלא.'
  const emailError = getEmailError(email)
  if (emailError) errors.email = emailError
  Object.assign(errors, getNewPasswordErrors({ password, confirm }))
  if (!terms) errors.terms = 'צריך לאשר כדי ליצור חשבון.'
  return errors
}

export function getDetailsErrors({ name, phone }) {
  const errors = {}
  if (name.trim().length < 2) errors.name = 'כתבו שם מלא.'
  if (phone.trim() && !isPhone(phone)) errors.phone = 'המספר לא תקין. לדוגמה: 050-000-0000'
  return errors
}
