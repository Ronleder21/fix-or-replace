// Dummy data for the wizard and the landing page
export const applianceTypes = [
  { id: 'washer', name: 'מכונת כביסה' },
  { id: 'dryer', name: 'מייבש כביסה' },
  { id: 'fridge', name: 'מקרר' },
  { id: 'freezer', name: 'מקפיא' },
  { id: 'dishwasher', name: 'מדיח כלים' },
  { id: 'oven', name: 'תנור / כיריים' },
  { id: 'airConditioner', name: 'מזגן' },
  { id: 'microwave', name: 'מיקרוגל' },
]

export const brands = ['Bosch', 'Samsung', 'LG', 'Electrolux', 'Whirlpool', 'Beko', 'Siemens', 'AEG']

export const emptyAppliance = {
  type: 'washer',
  otherName: '',
  brand: '',
  series: '',
  modelNumber: '',
  serial: '',
  productCode: '',
  barcode: '',
  energyCode: '',
  productionDate: '',
}

// The example shown when the wizard opens
export const startAppliance = { ...emptyAppliance, brand: 'Bosch', series: 'Serie 6' }

// The example model used for the suggestion and for the sticker photo
export const demoAppliance = {
  ...startAppliance,
  modelNumber: 'WAN28280IL/01',
  serial: 'FD 9905 012345',
}

export function getApplianceName({ type, otherName }) {
  return applianceTypes.find((item) => item.id === type)?.name ?? (otherName || 'מכשיר אחר')
}
