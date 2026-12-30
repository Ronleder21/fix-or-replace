import { getApplianceName } from './appliances.js'
import { getSavedAnswers } from './savedAnswers.js'
import { hasFaultInfo } from './symptoms.js'

// What every user saved: diagnoses and technician requests (newest first),
// appliances and the notification settings.
// Like the accounts, they are kept in this browser only.
const storageKey = 'fix-or-replace-history'
const emptyHistory = { diagnoses: [], requests: [], appliances: [], notifications: {} }

function readStorage() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) ?? {}
  } catch {
    return {}
  }
}

let histories = readStorage()

export function getHistory(email) {
  return { ...emptyHistory, ...histories[email] }
}

function saveAll(newHistories) {
  histories = newHistories
  try {
    localStorage.setItem(storageKey, JSON.stringify(histories))
  } catch {
    // Storage is blocked: the lists are still kept until the page is refreshed
  }
}

// Returns everything the user saved, after the change
function saveHistory(email, changes) {
  saveAll({ ...histories, [email]: { ...getHistory(email), ...changes } })
  return getHistory(email)
}

export function deleteHistory(email) {
  const { [email]: _deleted, ...rest } = histories
  saveAll(rest)
}

export function isComplete(answers) {
  return Boolean(answers?.appliance.type) && hasFaultInfo(answers.fault)
}

// Adds the diagnosis that was just filled in. After a change in the answers, the
// same diagnosis is updated and does not appear twice.
export function keepDiagnosis(email) {
  const answers = getSavedAnswers()
  if (!isComplete(answers)) return
  const { diagnoses } = getHistory(email)
  const previous = diagnoses.find((item) => item.id === answers.id)
  const diagnosis = {
    ...answers,
    fault: { ...answers.fault, photos: [] },
    date: previous?.date ?? new Date().toISOString(),
  }
  saveHistory(email, {
    diagnoses: previous
      ? diagnoses.map((item) => (item === previous ? diagnosis : item))
      : [diagnosis, ...diagnoses],
  })
}

// `appliance` is null when the request was made without a diagnosis
export function keepRequest(email, { city, time }, appliance) {
  const request = {
    id: Date.now(),
    date: new Date().toISOString(),
    appliance: appliance ? [getApplianceName(appliance), appliance.brand].filter(Boolean).join(' ') : '',
    city,
    time,
    technician: '',
    status: 'new',
  }
  saveHistory(email, { requests: [request, ...getHistory(email).requests] })
}

// The requests of all the users in this browser, for the admin page
export function getAllRequests() {
  return Object.entries(histories).flatMap(([email, { requests = [] }]) =>
    requests.map((request) => ({ technician: '', status: 'new', ...request, email, source: 'טופס באתר' })),
  )
}

export function updateRequest(email, id, changes) {
  const { requests } = getHistory(email)
  saveHistory(email, { requests: requests.map((item) => (item.id === id ? { ...item, ...changes } : item)) })
}

// Adds a new appliance, or replaces the one with the same id
export function keepAppliance(email, appliance) {
  const { appliances } = getHistory(email)
  return saveHistory(email, {
    appliances: appliance.id
      ? appliances.map((item) => (item.id === appliance.id ? appliance : item))
      : [...appliances, { ...appliance, id: Date.now() }],
  })
}

export function deleteAppliance(email, id) {
  return saveHistory(email, { appliances: getHistory(email).appliances.filter((item) => item.id !== id) })
}

export function keepNotifications(email, notifications) {
  return saveHistory(email, { notifications })
}

export function formatDate(date) {
  return new Date(date).toLocaleDateString('he-IL')
}
