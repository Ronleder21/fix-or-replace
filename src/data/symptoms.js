export const symptoms = [
  { id: 'noPower', name: 'לא נדלק' },
  { id: 'noise', name: 'רעש חזק בסחיטה' },
  { id: 'leak', name: 'נוזלים מים' },
  { id: 'noDrain', name: 'לא מנקז' },
  { id: 'errorCode', name: 'קוד שגיאה בתצוגה' },
  { id: 'burning', name: 'ריח שרוף' },
  { id: 'drumStuck', name: 'התוף לא מסתובב' },
  { id: 'doorLocked', name: 'הדלת לא נפתחת' },
  { id: 'vibration', name: 'רטט חזק / זז ממקומו' },
  { id: 'noHeat', name: 'לא מחמם' },
  { id: 'overheat', name: 'מתחמם יותר מדי' },
  { id: 'tripsPower', name: 'מקפיץ את החשמל' },
  { id: 'noCooling', name: 'לא מקרר' },
  { id: 'ice', name: 'קרח / כפור מצטבר' },
  { id: 'blinking', name: 'נורה מהבהבת' },
  { id: 'stopsMidway', name: 'כבה באמצע התוכנית' },
]

export const emptyFault = { symptoms: [], errorCode: '', description: '', photos: [] }

// The recommendation needs at least one of these
export function hasFaultInfo({ symptoms: selected, errorCode, description }) {
  return selected.length > 0 || errorCode.trim() !== '' || description.trim() !== ''
}
