// Dummy data for the wizard and the landing page.
// averagePrice (₪) and lifespan (years) are rough examples, not real research.
export const applianceTypes = [
  { id: 'washer', name: 'מכונת כביסה', averagePrice: 2400, lifespan: 10 },
  { id: 'dryer', name: 'מייבש כביסה', averagePrice: 2600, lifespan: 12 },
  { id: 'fridge', name: 'מקרר', averagePrice: 4200, lifespan: 13 },
  { id: 'freezer', name: 'מקפיא', averagePrice: 2200, lifespan: 13 },
  { id: 'dishwasher', name: 'מדיח כלים', averagePrice: 2300, lifespan: 10 },
  { id: 'oven', name: 'תנור / כיריים', averagePrice: 2500, lifespan: 14 },
  { id: 'airConditioner', name: 'מזגן', averagePrice: 3000, lifespan: 12 },
  { id: 'microwave', name: 'מיקרוגל', averagePrice: 500, lifespan: 8 },
]

const otherType = { id: 'other', name: 'מכשיר אחר', averagePrice: 1500, lifespan: 10 }

export const brands = ['Bosch', 'Samsung', 'LG', 'Electrolux', 'Whirlpool', 'Beko', 'Siemens', 'AEG']

// Fixed, so the example numbers stay the same on every screen
export const currentYear = 2026

// Newest first, for the select fields
export const purchaseYears = Array.from({ length: 27 }, (_, index) => String(currentYear - index))

// The wizard always opens empty
export const emptyAppliance = {
  type: '',
  otherName: '',
  brand: '',
  series: '',
  modelNumber: '',
  serial: '',
  productCode: '',
  barcode: '',
  energyCode: '',
  productionDate: '',
  year: '',
  price: '',
  warranty: '',
}

// The example model used for the suggestion and for the sticker photo
export const demoModel = {
  type: 'washer',
  brand: 'Bosch',
  series: 'Serie 6',
  modelNumber: 'WAN28280IL/01',
  serial: 'FD 9905 012345',
}

export function getApplianceType(type) {
  return applianceTypes.find((item) => item.id === type) ?? otherType
}

export function getApplianceName({ type, otherName }) {
  if (!type) return ''
  return (type === 'other' && otherName) || getApplianceType(type).name
}

export function getAge({ year }) {
  return year ? currentYear - Number(year) : null
}

// Simple estimate: 7.5% less for every year, never below 10% of the price
export function getCurrentValue(appliance) {
  const age = getAge(appliance)
  if (age === null || !Number(appliance.price)) return null
  const value = appliance.price * Math.max(1 - age * 0.075, 0.1)
  return Math.round(value / 50) * 50
}

export function formatPrice(value) {
  return `₪${value.toLocaleString('en-US')}`
}

export function formatPriceRange({ min, max }) {
  return `${formatPrice(min)}–${max.toLocaleString('en-US')}`
}

// Google search for a part or a manual of this appliance
export function getSearchUrl(text, appliance) {
  const model = appliance.modelNumber || appliance.series
  const words = [text, getApplianceName(appliance), appliance.brand, model].filter(Boolean)
  return `https://www.google.com/search?q=${encodeURIComponent(words.join(' '))}`
}
