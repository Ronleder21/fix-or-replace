// Accounts are kept in this browser only, until the site has a server.
// The password itself is never stored, only a salted hash of it.
const accountsKey = 'fix-or-replace-accounts'
const sessionKey = 'fix-or-replace-user'
const adminKey = 'fix-or-replace-admin'
const adminSessionKey = 'fix-or-replace-admin-session'

function read(storage, key) {
  try {
    return JSON.parse(window[storage].getItem(key))
  } catch {
    return null
  }
}

function write(storage, key, value) {
  try {
    if (value === null) window[storage].removeItem(key)
    else window[storage].setItem(key, JSON.stringify(value))
  } catch {
    // Storage is blocked: the account still works until the page is refreshed
  }
}

let accounts = read('localStorage', accountsKey) ?? []

function saveAccounts(newAccounts) {
  accounts = newAccounts
  write('localStorage', accountsKey, accounts)
}

const cleanEmail = (email) => email.trim().toLowerCase()
const findAccount = (email) => accounts.find((account) => account.email === cleanEmail(email))
const toHex = (bytes) => Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('')

async function hashPassword(password, salt) {
  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits'])
  const options = { name: 'PBKDF2', hash: 'SHA-256', salt: encoder.encode(salt), iterations: 200000 }
  return toHex(new Uint8Array(await crypto.subtle.deriveBits(options, key, 256)))
}

// A new random salt, and the hash of the password with it
async function protectPassword(password) {
  const salt = toHex(crypto.getRandomValues(new Uint8Array(16)))
  return { salt, passwordHash: await hashPassword(password, salt) }
}

async function isPasswordCorrect(password, saved) {
  return (await hashPassword(password, saved.salt)) === saved.passwordHash
}

// What the pages get: the account without the password hash
function toUser({ name, email, phone, city }) {
  return { name, email, phone, city }
}

// "Remember me" keeps the user logged in after the browser is closed
function startSession(email, remember) {
  write('localStorage', sessionKey, remember ? email : null)
  write('sessionStorage', sessionKey, remember ? null : email)
}

export function getCurrentUser() {
  const email = read('sessionStorage', sessionKey) ?? read('localStorage', sessionKey)
  const account = email && findAccount(email)
  return account ? toUser(account) : null
}

// Returns the new user, or null when the email already has an account
export async function createAccount({ name, email, password }) {
  const protectedPassword = await protectPassword(password)
  if (findAccount(email)) return null
  const account = {
    name: name.trim(),
    email: cleanEmail(email),
    phone: '',
    city: '',
    createdAt: new Date().toISOString(),
    ...protectedPassword,
  }
  saveAccounts([...accounts, account])
  startSession(account.email, false)
  return toUser(account)
}

// Returns the user, or null when the email or the password is wrong
export async function logIn({ email, password, remember }) {
  const account = findAccount(email)
  if (!account || !(await isPasswordCorrect(password, account))) return null
  startSession(account.email, remember)
  return toUser(account)
}

export function logOut() {
  write('localStorage', sessionKey, null)
  write('sessionStorage', sessionKey, null)
}

export function updateAccount(email, { name, phone, city }) {
  const details = { name: name.trim(), phone: phone.trim(), city }
  saveAccounts(accounts.map((account) => (account.email === email ? { ...account, ...details } : account)))
  return { email, ...details }
}

export function deleteAccount(email) {
  saveAccounts(accounts.filter((account) => account.email !== email))
  logOut()
}

// For the admin page, newest first
export function getUsers() {
  return accounts.map((account) => ({ ...toUser(account), createdAt: account.createdAt })).reverse()
}

// One admin password for this browser, separate from the user accounts.
// It keeps the page closed on screen only. Real protection needs a server.
export function hasAdmin() {
  return read('localStorage', adminKey) !== null
}

export async function createAdmin(password) {
  write('localStorage', adminKey, await protectPassword(password))
  write('sessionStorage', adminSessionKey, true)
}

// Returns whether the password was right
export async function logInAdmin(password) {
  const isCorrect = await isPasswordCorrect(password, read('localStorage', adminKey))
  if (isCorrect) write('sessionStorage', adminSessionKey, true)
  return isCorrect
}

export function isAdminLoggedIn() {
  return hasAdmin() && read('sessionStorage', adminSessionKey) === true
}

export function logOutAdmin() {
  write('sessionStorage', adminSessionKey, null)
}
