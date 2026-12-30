// Keeps the wizard answers while moving between pages, and after a refresh.
// They stay in this browser tab only; nothing is sent anywhere.
const storageKey = 'fix-or-replace-answers'

// Opening the site from the address bar starts empty. Only a refresh, or coming
// back to the site with the browser's arrows, brings the last answers back.
function readStorage() {
  const [visit] = performance.getEntriesByType('navigation')
  if (visit?.type === 'navigate') return null
  try {
    return JSON.parse(sessionStorage.getItem(storageKey))
  } catch {
    return null
  }
}

let answers = readStorage()

export function getSavedAnswers() {
  return answers
}

// Pass null to forget them
export function saveAnswers(newAnswers) {
  answers = newAnswers
  // The browser drops the chosen photos on refresh, so they are not stored
  const stored = newAnswers && { ...newAnswers, fault: { ...newAnswers.fault, photos: [] } }
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(stored))
  } catch {
    // Storage is blocked: the answers are still kept until the page is refreshed
  }
}
