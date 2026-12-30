export const cities = [
  'תל אביב-יפו',
  'ירושלים',
  'חיפה',
  'ראשון לציון',
  'פתח תקווה',
  'רמת גן',
  'נתניה',
  'באר שבע',
]

export const visitTimes = ['בוקר', 'צהריים', 'ערב']

// The form always opens empty
export const emptyRequest = { name: '', phone: '', city: '', time: '', notes: '', consent: false }

// Israeli mobile or landline number, with or without dashes and spaces
export function isPhone(value) {
  return /^0(5\d{8}|7\d{8}|[23489]\d{7})$/.test(value.replace(/[\s-]/g, ''))
}

// Returns a message for every field that has to be fixed
export function getRequestErrors({ name, phone, city, consent }) {
  const errors = {}
  if (name.trim().length < 2) errors.name = 'כתבו שם מלא.'
  if (!phone.trim()) errors.phone = 'כתבו מספר טלפון.'
  else if (!isPhone(phone)) errors.phone = 'המספר לא תקין. לדוגמה: 050-000-0000'
  if (!city) errors.city = 'בחרו עיר.'
  if (!consent) errors.consent = 'צריך לאשר כדי שהטכנאי יוכל לחזור אליכם.'
  return errors
}
