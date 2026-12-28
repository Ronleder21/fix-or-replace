// General names. A few appliances use their own wording, see typeNames below.
const symptomNames = {
  noPower: 'לא נדלק',
  noise: 'רעש חזק',
  leak: 'נוזלים מים',
  noDrain: 'לא מנקז',
  noFill: 'לא נכנסים מים',
  notCleaning: 'הכלים יוצאים מלוכלכים',
  errorCode: 'קוד שגיאה בתצוגה',
  burning: 'ריח שרוף',
  drumStuck: 'התוף לא מסתובב',
  plateStuck: 'הצלחת לא מסתובבת',
  doorLocked: 'הדלת לא נפתחת',
  doorOpen: 'הדלת לא נסגרת טוב',
  vibration: 'רטט חזק / זז ממקומו',
  noHeat: 'לא מחמם',
  overheat: 'מתחמם יותר מדי',
  tripsPower: 'מקפיץ את החשמל',
  noCooling: 'לא מקרר',
  ice: 'קרח / כפור מצטבר',
  weakAir: 'זרימת אוויר חלשה',
  badSmell: 'ריח לא נעים',
  blinking: 'נורה מהבהבת',
  stopsMidway: 'כבה באמצע הפעולה',
}

const typeNames = {
  washer: { noise: 'רעש חזק בסחיטה', stopsMidway: 'נעצרת באמצע התוכנית' },
  dryer: { noHeat: 'לא מחמם / לא מייבש', stopsMidway: 'נעצר באמצע התוכנית' },
  dishwasher: { noHeat: 'לא מחמם / לא מייבש', stopsMidway: 'נעצר באמצע התוכנית' },
  freezer: { noCooling: 'לא מקפיא' },
  airConditioner: { noCooling: 'לא מקרר / לא מחמם', leak: 'מטפטף מים', stopsMidway: 'כבה מעצמו' },
}

// Only the symptoms that can happen in each appliance, in the order they are shown
const symptomsByType = {
  washer: [
    'noPower', 'noDrain', 'noFill', 'leak', 'drumStuck', 'noise', 'vibration', 'doorLocked',
    'noHeat', 'errorCode', 'stopsMidway', 'blinking', 'burning', 'tripsPower',
  ],
  dryer: [
    'noPower', 'noHeat', 'overheat', 'drumStuck', 'noise', 'vibration', 'doorOpen',
    'errorCode', 'stopsMidway', 'blinking', 'burning', 'tripsPower',
  ],
  fridge: [
    'noPower', 'noCooling', 'ice', 'leak', 'noise', 'doorOpen',
    'errorCode', 'blinking', 'burning', 'tripsPower',
  ],
  freezer: [
    'noPower', 'noCooling', 'ice', 'leak', 'noise', 'doorOpen',
    'errorCode', 'blinking', 'burning', 'tripsPower',
  ],
  dishwasher: [
    'noPower', 'notCleaning', 'noDrain', 'noFill', 'leak', 'noHeat', 'noise', 'doorOpen',
    'errorCode', 'stopsMidway', 'blinking', 'burning', 'tripsPower',
  ],
  oven: [
    'noPower', 'noHeat', 'overheat', 'doorOpen', 'noise',
    'errorCode', 'stopsMidway', 'blinking', 'burning', 'tripsPower',
  ],
  airConditioner: [
    'noPower', 'noCooling', 'weakAir', 'leak', 'ice', 'noise', 'badSmell',
    'errorCode', 'stopsMidway', 'blinking', 'burning', 'tripsPower',
  ],
  microwave: [
    'noPower', 'noHeat', 'plateStuck', 'doorOpen', 'noise',
    'errorCode', 'stopsMidway', 'burning', 'tripsPower',
  ],
  other: [
    'noPower', 'noise', 'leak', 'vibration', 'noHeat', 'overheat',
    'errorCode', 'stopsMidway', 'blinking', 'burning', 'tripsPower',
  ],
}

export function getSymptoms(type) {
  const ids = symptomsByType[type] ?? symptomsByType.other
  return ids.map((id) => ({ id, name: typeNames[type]?.[id] ?? symptomNames[id] }))
}

export const emptyFault = { symptoms: [], errorCode: '', description: '', photos: [] }

// The recommendation needs at least one of these
export function hasFaultInfo({ symptoms: selected, errorCode, description }) {
  return selected.length > 0 || errorCode.trim() !== '' || description.trim() !== ''
}
