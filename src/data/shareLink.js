// There is no server, so the link itself holds the diagnosis. Only what the document
// shows is included: no serial number, no free text and no details of the user.
const applianceFields = ['type', 'otherName', 'brand', 'series', 'modelNumber', 'year', 'price', 'warranty']

function pick(source, fields) {
  return Object.fromEntries(fields.map((field) => [field, String(source[field] ?? '')]))
}

function getShared({ date, appliance, fault }) {
  return {
    date: new Date(date ?? Date.now()).toISOString(),
    appliance: pick(appliance, applianceFields),
    fault: { symptoms: fault.symptoms.map(String), errorCode: String(fault.errorCode) },
  }
}

export function getSharePath(diagnosis) {
  const bytes = new TextEncoder().encode(JSON.stringify(getShared(diagnosis)))
  const text = btoa(String.fromCharCode(...bytes))
  return `/share/${text.replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '')}`
}

// Returns the diagnosis from the link, or null when the link is broken
export function readShareToken(token) {
  try {
    const text = atob(token.replaceAll('-', '+').replaceAll('_', '/'))
    const bytes = Uint8Array.from(text, (letter) => letter.charCodeAt(0))
    const shared = getShared(JSON.parse(new TextDecoder().decode(bytes)))
    return shared.appliance.type ? shared : null
  } catch {
    return null
  }
}
