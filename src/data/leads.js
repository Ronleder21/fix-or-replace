import { getAllRequests, updateRequest } from './history.js'

export const leadStatuses = { new: 'חדש', sent: 'נשלח', done: 'טופל' }

// Example people, not real technicians
export const technicians = [
  { name: 'דוד לוי', city: 'תל אביב-יפו', field: 'כביסה וכלים' },
  { name: 'אבי מזרחי', city: 'ירושלים', field: 'כביסה וייבוש' },
  { name: 'יוסי אברהם', city: 'רמת גן', field: 'תנורים ומיקרוגלים' },
  { name: 'רונן שפירא', city: 'ראשון לציון', field: 'קירור ומיזוג' },
]

const demoLeads = [
  { id: 1, date: '2026-12-21', appliance: 'מכונת כביסה Bosch', city: 'תל אביב-יפו', time: 'בוקר', technician: '', status: 'new' },
  { id: 2, date: '2026-12-21', appliance: 'מקרר LG', city: 'חיפה', time: 'ערב', technician: '', status: 'new' },
  { id: 3, date: '2026-12-20', appliance: 'מדיח כלים Siemens', city: 'תל אביב-יפו', time: '', technician: 'דוד לוי', status: 'sent' },
  { id: 4, date: '2026-12-19', appliance: 'מייבש כביסה Electrolux', city: 'ירושלים', time: 'צהריים', technician: 'אבי מזרחי', status: 'sent' },
  { id: 5, date: '2026-12-18', appliance: 'תנור / כיריים Bosch', city: 'רמת גן', time: 'בוקר', technician: 'יוסי אברהם', status: 'done' },
  { id: 6, date: '2026-12-17', appliance: 'מכונת כביסה AEG', city: 'ראשון לציון', time: '', technician: 'רונן שפירא', status: 'done' },
].map((lead) => ({ ...lead, source: 'נתון לדוגמה' }))

const storageKey = 'fix-or-replace-leads'

function readStorage() {
  try {
    return JSON.parse(localStorage.getItem(storageKey))
  } catch {
    return null
  }
}

let leads = readStorage() ?? demoLeads

function saveLeads(newLeads) {
  leads = newLeads
  try {
    localStorage.setItem(storageKey, JSON.stringify(leads))
  } catch {
    // Storage is blocked: the changes are kept until the page is refreshed
  }
}

// The example requests together with the ones that users of this browser sent
export function getLeads() {
  return [...getAllRequests(), ...leads].sort((a, b) => new Date(b.date) - new Date(a.date))
}

// A request of a user has an `email`, and is updated in that user's personal area
export function updateLead(lead, changes) {
  if (lead.email) updateRequest(lead.email, lead.id, changes)
  else saveLeads(leads.map((item) => (item.id === lead.id ? { ...item, ...changes } : item)))
}

export function addLead(lead) {
  const added = { id: Date.now(), date: new Date().toISOString(), technician: '', status: 'new', source: 'הוספה ידנית' }
  saveLeads([{ ...lead, ...added }, ...leads])
}
