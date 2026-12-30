import { currentYear, getApplianceType, getCurrentValue } from './appliances.js'

// Example data only: the prices and the percentages are not real research.
// Each group covers a few symptoms. The first group that matches is used, so the
// dangerous ones (electricity and heat) come first. A group with `types` fits only
// those appliances, so it comes before the general group. `diy` is null when a home repair
// is not recommended.
export const faultGroups = [
  {
    symptoms: ['burning', 'tripsPower', 'noPower'],
    module: 'Power',
    summary: 'התקלה ככל הנראה באספקת החשמל של המכשיר.',
    warning: 'נתקו את המכשיר מהחשמל ואל תפתחו אותו בעצמכם.',
    diy: null,
    technician: { min: 350, max: 650, note: 'כולל בדיקת חשמל והחלפת החלק' },
    causes: [
      { name: 'כבל או תקע פגום', text: 'חיבור רופף או כבל שנשחק', chance: 45 },
      { name: 'קצר ברכיב פנימי', text: 'רטיבות או בלאי באחד הרכיבים', chance: 35 },
      { name: 'תקלה בכרטיס הפיקוד', text: 'הכרטיס לא מעביר מתח לשאר המכשיר', chance: 20 },
    ],
  },
  {
    types: ['microwave'],
    symptoms: ['noHeat'],
    module: 'Magnetron',
    summary: 'התקלה ככל הנראה ברכיב שמייצר את החום.',
    diy: null,
    technician: { min: 250, max: 450, note: 'כולל בדיקה והחלפת הרכיב' },
    causes: [
      { name: 'מגנטרון תקול', text: 'הרכיב שמחמם את האוכל הפסיק לעבוד', chance: 50 },
      { name: 'מתג דלת', text: 'המכשיר לא מזהה שהדלת סגורה', chance: 30 },
      { name: 'רכיב מתח גבוה', text: 'קבל או דיודה שנשרפו, רק טכנאי יכול לטפל', chance: 20 },
    ],
  },
  {
    types: ['dryer'],
    symptoms: ['noHeat', 'overheat'],
    module: 'Heater',
    summary: 'התקלה ככל הנראה בזרימת האוויר או בגוף החימום.',
    diy: null,
    technician: { min: 350, max: 600, note: 'כולל ניקוי פנימי והחלפת החלק' },
    causes: [
      { name: 'זרימת אוויר חסומה', text: 'מוך שהצטבר במסנן או בצינור האוויר', chance: 50 },
      { name: 'גוף חימום תקול', text: 'גוף החימום נשרף או מתחמם חלקית', chance: 30 },
      { name: 'חיישן טמפרטורה', text: 'החיישן מודד טמפרטורה שגויה', chance: 20 },
    ],
  },
  {
    symptoms: ['noHeat', 'overheat'],
    module: 'Heater',
    summary: 'התקלה ככל הנראה בגוף החימום או בחיישן הטמפרטורה.',
    diy: null,
    technician: { min: 350, max: 600, note: 'כולל בדיקה והחלפת גוף חימום' },
    causes: [
      { name: 'גוף חימום שרוף', text: 'אבנית או בלאי בגוף החימום', chance: 50 },
      { name: 'חיישן טמפרטורה', text: 'החיישן מודד טמפרטורה שגויה', chance: 35 },
      { name: 'תקלה בכרטיס הפיקוד', text: 'הכרטיס לא מפעיל את החימום בזמן', chance: 15 },
    ],
  },
  {
    types: ['airConditioner'],
    symptoms: ['leak'],
    module: 'Drain line',
    summary: 'התקלה ככל הנראה בניקוז המים של המזגן.',
    diy: { min: 20, max: 100, note: 'ניקוי מסננים ופתיחת צינור הניקוז' },
    technician: { min: 250, max: 450, note: 'כולל ניקוי ופתיחת הניקוז' },
    causes: [
      { name: 'צינור ניקוז סתום', text: 'לכלוך שחוסם את יציאת המים', chance: 60 },
      { name: 'מסננים מלוכלכים', text: 'נוצר קרח שנמס ומטפטף', chance: 25 },
      { name: 'יחידה לא מפולסת', text: 'המים לא זורמים לכיוון הניקוז', chance: 15 },
    ],
  },
  {
    types: ['fridge', 'freezer'],
    symptoms: ['leak'],
    module: 'Defrost drain',
    summary: 'התקלה ככל הנראה בניקוז של מי ההפשרה.',
    diy: { min: 20, max: 120, note: 'ניקוי פתח הניקוז או אטם חדש' },
    technician: { min: 300, max: 500, note: 'כולל פתיחת הניקוז ובדיקת אטימה' },
    causes: [
      { name: 'פתח ניקוז סתום', text: 'שאריות אוכל או קרח שחוסמים את הפתח', chance: 55 },
      { name: 'אטם דלת שחוק', text: 'אוויר חם נכנס ונוצרים מים', chance: 30 },
      { name: 'מגש מים סדוק', text: 'המגש בגב המכשיר לא מחזיק את המים', chance: 15 },
    ],
  },
  {
    symptoms: ['leak'],
    module: 'Water line',
    summary: 'התקלה ככל הנראה בצינור או באטם.',
    diy: { min: 50, max: 150, note: 'אטם או צינור חדש' },
    technician: { min: 300, max: 500, note: 'כולל איתור הנזילה והחלפת אטם' },
    causes: [
      { name: 'צינור רופף או סדוק', text: 'חיבור שהשתחרר או צינור ישן', chance: 50 },
      { name: 'אטם שחוק', text: 'האטם התקשה או נקרע ולא סוגר היטב', chance: 35 },
      { name: 'סתימה בניקוז', text: 'המים לא מתנקזים ויוצאים החוצה', chance: 15 },
    ],
  },
  {
    symptoms: ['noFill'],
    module: 'Water inlet',
    summary: 'התקלה ככל הנראה בכניסת המים למכשיר.',
    diy: { min: 30, max: 130, note: 'ניקוי מסנן או ברז כניסה חדש' },
    technician: { min: 300, max: 480, note: 'כולל בדיקה והחלפת ברז כניסה' },
    causes: [
      { name: 'מסנן כניסה סתום', text: 'אבנית או חול שחוסמים את המים', chance: 45 },
      { name: 'ברז סגור או צינור מקופל', text: 'המים לא מגיעים למכשיר', chance: 30 },
      { name: 'ברז חשמלי תקול', text: 'הברז הפנימי לא נפתח', chance: 25 },
    ],
  },
  {
    types: ['dishwasher'],
    symptoms: ['notCleaning'],
    module: 'Spray arms',
    summary: 'התקלה ככל הנראה במסנן או בזרועות ההתזה.',
    diy: { min: 20, max: 120, note: 'ניקוי מסנן וזרועות התזה' },
    technician: { min: 300, max: 500, note: 'כולל ניקוי ובדיקת משאבה' },
    causes: [
      { name: 'מסנן סתום', text: 'שאריות אוכל שחוסמות את זרימת המים', chance: 50 },
      { name: 'זרועות התזה חסומות', text: 'אבנית או לכלוך בחורים של הזרועות', chance: 35 },
      { name: 'משאבת שטיפה חלשה', text: 'לחץ המים נמוך מהרגיל', chance: 15 },
    ],
  },
  {
    symptoms: ['noDrain'],
    module: 'Drain pump',
    summary: 'התקלה ככל הנראה במשאבת הניקוז.',
    diy: { min: 80, max: 120, note: 'חלק חילוף חליפי או ניקוי פילטר' },
    technician: { min: 350, max: 550, note: 'כולל בדיקה והחלפת משאבה' },
    causes: [
      { name: 'משאבת ניקוז סתומה', text: 'לכלוך, סיבים או אבנית החוסמים את מדחף המשאבה', chance: 65 },
      { name: 'צינור ניקוז מקופל', text: 'כיפוף בגב המכשיר או סתימה חלקית בחיבור לביוב', chance: 20 },
      { name: 'תקלה בכרטיס הפיקוד', text: 'ממסר פיקוד שאינו מעביר מתח למשאבת הריקון', chance: 15 },
    ],
  },
  {
    types: ['airConditioner'],
    symptoms: ['noCooling', 'ice', 'weakAir', 'badSmell'],
    module: 'Airflow',
    summary: 'התקלה ככל הנראה בזרימת האוויר של המזגן.',
    diy: { min: 30, max: 150, note: 'ניקוי או החלפה של המסננים' },
    technician: { min: 350, max: 800, note: 'כולל ניקוי ובדיקת גז' },
    causes: [
      { name: 'מסננים מלוכלכים', text: 'אבק שחוסם את זרימת האוויר', chance: 55 },
      { name: 'לכלוך ביחידה הפנימית', text: 'אבק ועובש על המאוורר או על הסוללה', chance: 25 },
      { name: 'חוסר בגז', text: 'דליפה במערכת, רק טכנאי יכול לטפל', chance: 20 },
    ],
  },
  {
    types: ['dryer', 'dishwasher', 'oven', 'microwave'],
    symptoms: ['doorOpen'],
    module: 'Door latch',
    summary: 'התקלה ככל הנראה בסגירה של הדלת.',
    diy: { min: 40, max: 150, note: 'סוגר, ציר או אטם חדש' },
    technician: { min: 250, max: 450, note: 'כולל כיוון הדלת והחלפת החלק' },
    causes: [
      { name: 'סוגר דלת שחוק', text: 'הסוגר לא תופס עד הסוף', chance: 45 },
      { name: 'ציר עקום', text: 'הדלת לא יושבת ישר במקום', chance: 30 },
      { name: 'אטם שיצא מהמקום', text: 'האטם מפריע לדלת להיסגר', chance: 25 },
    ],
  },
  {
    symptoms: ['noCooling', 'ice', 'doorOpen'],
    module: 'Cooling',
    summary: 'התקלה ככל הנראה בזרימת האוויר או באטימה.',
    diy: { min: 50, max: 180, note: 'ניקוי, הפשרה או אטם דלת חדש' },
    technician: { min: 400, max: 900, note: 'כולל בדיקה של מערכת הקירור' },
    causes: [
      { name: 'אוורור חסום', text: 'אבק או כפור שחוסמים את זרימת האוויר', chance: 45 },
      { name: 'אטימה לא טובה', text: 'אוויר חם נכנס פנימה דרך האטם', chance: 35 },
      { name: 'תקלה במערכת הקירור', text: 'מדחס חלש או חוסר בגז, רק טכנאי יכול לטפל', chance: 20 },
    ],
  },
  {
    symptoms: ['doorLocked'],
    module: 'Door lock',
    summary: 'התקלה ככל הנראה במנגנון הנעילה של הדלת.',
    diy: { min: 60, max: 150, note: 'מנעול דלת חליפי' },
    technician: { min: 300, max: 480, note: 'כולל פתיחה והחלפת מנעול' },
    causes: [
      { name: 'מנעול דלת תקול', text: 'המנעול לא משתחרר בסוף התוכנית', chance: 55 },
      { name: 'מים שנשארו במכשיר', text: 'הדלת ננעלת כל עוד יש מים בפנים', chance: 30 },
      { name: 'ידית שבורה', text: 'הידית לא מפעילה את המנגנון', chance: 15 },
    ],
  },
  {
    types: ['fridge', 'freezer', 'airConditioner'],
    symptoms: ['noise'],
    module: 'Fan',
    summary: 'התקלה ככל הנראה במאוורר או בפילוס של המכשיר.',
    diy: { min: 20, max: 150, note: 'ניקוי, פילוס או מאוורר חדש' },
    technician: { min: 350, max: 750, note: 'כולל בדיקה והחלפת מאוורר' },
    causes: [
      { name: 'מאוורר מלוכלך או תקול', text: 'אבק או קרח שנוגעים בכנפיים', chance: 50 },
      { name: 'מכשיר לא יציב', text: 'רגלית או תושבת רופפת שגורמת לרעידות', chance: 30 },
      { name: 'מדחס שחוק', text: 'רעש קבוע וחזק, דורש טכנאי', chance: 20 },
    ],
  },
  {
    types: ['dishwasher'],
    symptoms: ['noise'],
    module: 'Wash pump',
    summary: 'התקלה ככל הנראה בזרועות ההתזה או במשאבה.',
    diy: { min: 20, max: 150, note: 'ניקוי מסנן והוצאת גוף זר' },
    technician: { min: 350, max: 600, note: 'כולל בדיקה והחלפת משאבה' },
    causes: [
      { name: 'זרוע שנתקעת בכלים', text: 'כלי גבוה או זרוע שהשתחררה', chance: 45 },
      { name: 'גוף זר במשאבה', text: 'שבר זכוכית או שאריות אוכל קשות', chance: 35 },
      { name: 'משאבה שחוקה', text: 'רעש שמתחזק עם הזמן', chance: 20 },
    ],
  },
  {
    types: ['microwave', 'oven'],
    symptoms: ['noise', 'plateStuck'],
    module: 'Motor',
    summary: 'התקלה ככל הנראה במנוע קטן או במאוורר.',
    diy: null,
    technician: { min: 250, max: 450, note: 'כולל בדיקה והחלפת המנוע' },
    causes: [
      { name: 'מנוע תקול', text: 'המנוע נתקע או מסתובב בכבדות', chance: 45 },
      { name: 'מאוורר רופף', text: 'הכנפיים נוגעות בגוף המכשיר', chance: 35 },
      { name: 'חלק שזז מהמקום', text: 'טבעת, צלחת או מגש שלא יושבים טוב', chance: 20 },
    ],
  },
  {
    types: ['other'],
    symptoms: ['noise', 'vibration'],
    module: 'Moving parts',
    summary: 'התקלה ככל הנראה בחלק נע או בחיבור רופף.',
    diy: null,
    technician: { min: 250, max: 550, note: 'כולל בדיקה והחלפת החלק' },
    causes: [
      { name: 'חיבור רופף', text: 'בורג או חלק שהשתחרר', chance: 45 },
      { name: 'חלק נע שחוק', text: 'בלאי שמתחזק עם הזמן', chance: 35 },
      { name: 'מנוע תקול', text: 'המנוע עובד בכבדות', chance: 20 },
    ],
  },
  {
    symptoms: ['noise', 'vibration', 'drumStuck'],
    module: 'Moving parts',
    summary: 'התקלה ככל הנראה בחלקים הנעים או בפילוס של המכשיר.',
    diy: { min: 60, max: 180, note: 'פילוס, ניקוי או רצועה חדשה' },
    technician: { min: 350, max: 700, note: 'כולל פירוק והחלפת החלק' },
    causes: [
      { name: 'מכשיר לא מפולס', text: 'רגלית לא יציבה או עומס לא מאוזן', chance: 45 },
      { name: 'רצועה רופפת', text: 'הרצועה נשחקה או יצאה מהמקום', chance: 30 },
      { name: 'מסבים שחוקים', text: 'רעש שמתחזק עם הזמן, דורש טכנאי', chance: 25 },
    ],
  },
]

// Used when the fault is only an error code, a description or a general symptom
const generalFault = {
  module: 'Unknown',
  summary: 'לפי מה שמילאתם אי אפשר לזהות את החלק התקול, וצריך בדיקה של טכנאי.',
  diy: null,
  technician: { min: 250, max: 550, note: 'כולל ביקור ואבחון' },
  causes: [
    { name: 'תקלה בכרטיס הפיקוד', text: 'הכרטיס עוצר את הפעולה או מציג שגיאה', chance: 40 },
    { name: 'חיישן תקול', text: 'המכשיר מקבל נתון שגוי ונעצר', chance: 35 },
    { name: 'חיבור חשמלי רופף', text: 'הפעולה נקטעת מדי פעם', chance: 25 },
  ],
}

// High voltage or gas: a home repair is never recommended
const technicianOnlyTypes = ['microwave', 'oven']

const middle = ({ min, max }) => (min + max) / 2

// 100 minus the repair's share of a new appliance, minus up to 20 points or more for age
function getScore(repairCost, newPrice, appliance, lifespan) {
  const ageShare = appliance.year ? (currentYear - appliance.year) / lifespan : 0.5
  const score = Math.round(100 - (repairCost / newPrice) * 100 - ageShare * 20)
  return Math.min(Math.max(score, 5), 95)
}

// Turns the wizard answers into everything the result page shows
export function getDiagnosis({ appliance, fault }) {
  const group =
    faultGroups.find(
      ({ types, symptoms }) =>
        (!types || types.includes(appliance.type)) && symptoms.some((id) => fault.symptoms.includes(id)),
    ) ?? generalFault
  const diy = technicianOnlyTypes.includes(appliance.type) ? null : group.diy
  const { averagePrice: newPrice, lifespan } = getApplianceType(appliance.type)
  const repairCost = middle(diy ?? group.technician)
  const score = getScore(repairCost, newPrice, appliance, lifespan)

  let verdict = diy ? 'fix' : 'technician'
  if (score < 50) verdict = 'replace'

  return {
    ...group,
    diy,
    newPrice,
    score,
    verdict,
    share: Math.ceil((repairCost / newPrice) * 100),
    currentValue: getCurrentValue(appliance) ?? newPrice / 2,
    errorCode: fault.errorCode.trim(),
    inWarranty: appliance.warranty === 'yes',
  }
}

// Checks a technician's price against the home repair and the appliance's value
export function checkQuote(quote, { diy, technician, currentValue, verdict }) {
  if (verdict === 'replace' || quote >= currentValue) {
    return { verdict: 'replace', reason: 'התיקון לא משתלם ביחס לשווי המכשיר' }
  }
  if (diy && quote > diy.max * 2) {
    return { verdict: 'fix', saving: quote - middle(diy) }
  }
  if (quote > technician.max) {
    return { verdict: 'technician', reason: 'יקר מהמקובל. כדאי לבקש הצעה נוספת' }
  }
  return { verdict: 'technician', reason: 'הצעה הוגנת, חוסכת זמן והתעסקות' }
}

// The verdict in words, for the result page and the shared document
export const verdictTitles = { fix: 'לתקן לבד.', technician: 'להזמין טכנאי.', replace: 'להחליף.' }

export function getExplanation({ verdict, share }) {
  if (verdict === 'fix') return `תיקון עצמי יעלה בערך ${share}% ממחיר מכשיר חדש.`
  if (verdict === 'technician') return `תיקון אצל טכנאי יעלה בערך ${share}% ממחיר מכשיר חדש.`
  return `התיקון יעלה בערך ${share}% ממחיר מכשיר חדש, וביחס לגיל המכשיר הוא כבר לא משתלם.`
}

// What a home repair saves compared to a technician. 0 when it is not the recommendation.
export function getSaving({ verdict, diy, technician }) {
  return verdict === 'fix' ? middle(technician) - middle(diy) : 0
}
