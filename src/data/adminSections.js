import { applianceTypes, formatPrice, getApplianceType } from './appliances.js'
import { faultGroups } from './diagnosis.js'
import { guides } from './guides.js'
import { technicians } from './leads.js'
import { getSymptoms } from './symptoms.js'

const allTypes = [...applianceTypes, getApplianceType('other')]
const allGuides = Object.entries(guides)
const typeName = (id) => getApplianceType(id).name

// The tables of the admin page, made from the same data that the site uses.
// `users` and `requests` have no table here, because they have components of their own.
export const adminSections = [
  {
    id: 'appliances',
    name: 'מכשירים',
    columns: [
      { key: 'name', label: 'מכשיר' },
      { key: 'price', label: 'מחיר ממוצע' },
      { key: 'lifespan', label: 'אורך חיים בשנים' },
    ],
    rows: allTypes.map(({ id, name, averagePrice, lifespan }) => ({
      id,
      name,
      price: formatPrice(averagePrice),
      lifespan,
    })),
  },
  {
    id: 'symptoms',
    name: 'סימפטומים',
    columns: [
      { key: 'appliance', label: 'מכשיר' },
      { key: 'symptoms', label: 'סימפטומים' },
    ],
    rows: allTypes.map(({ id, name }) => ({
      id,
      appliance: name,
      symptoms: getSymptoms(id)
        .map((symptom) => symptom.name)
        .join(', '),
    })),
  },
  {
    id: 'causes',
    name: 'גורמי תקלה',
    columns: [
      { key: 'causes', label: 'גורמים וסיכוי' },
      { key: 'appliances', label: 'מכשירים' },
      { key: 'price', label: 'מחיר טכנאי' },
    ],
    rows: faultGroups.map(({ causes, types, technician }, index) => ({
      id: index,
      causes: causes.map((cause) => `${cause.name} (${cause.chance}%)`).join(', '),
      appliances: types ? types.map(typeName).join(', ') : 'כל המכשירים',
      price: `${formatPrice(technician.min)} עד ${formatPrice(technician.max)}`,
    })),
  },
  {
    id: 'guides',
    name: 'מדריכים',
    columns: [
      { key: 'title', label: 'מדריך' },
      { key: 'difficulty', label: 'רמת קושי' },
      { key: 'minutes', label: 'זמן בדקות' },
      { key: 'steps', label: 'שלבים' },
    ],
    rows: allGuides.map(([id, { title, difficulty, minutes, steps }]) => ({
      id,
      title,
      difficulty,
      minutes,
      steps: steps.length,
    })),
  },
  {
    id: 'parts',
    name: 'חלקים ומחירים',
    columns: [
      { key: 'name', label: 'חלק' },
      { key: 'guide', label: 'מדריך' },
      { key: 'price', label: 'מחיר לדוגמה' },
    ],
    rows: allGuides
      .filter(([, { part }]) => part)
      .map(([id, { title, part }]) => ({ id, name: part.name, guide: title, price: formatPrice(part.price) })),
  },
  {
    id: 'technicians',
    name: 'טכנאים',
    columns: [
      { key: 'name', label: 'שם' },
      { key: 'city', label: 'עיר' },
      { key: 'field', label: 'תחום' },
    ],
    rows: technicians.map((technician) => ({ id: technician.name, ...technician })),
  },
  { id: 'users', name: 'משתמשים' },
  { id: 'requests', name: 'פניות', title: 'פניות שנכנסו' },
]
