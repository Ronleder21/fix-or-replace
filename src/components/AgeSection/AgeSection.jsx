import FormField from '../FormField/FormField.jsx'
import ReadoutStat from '../ReadoutStat/ReadoutStat.jsx'
import WizardSection from '../WizardSection/WizardSection.jsx'
import { currentYear, getAge, getApplianceType } from '../../data/appliances.js'
import styles from './AgeSection.module.css'

const years = Array.from({ length: 27 }, (_, index) => String(currentYear - index))

// Hebrew uses the plural up to ten: 10 שנים, 12 שנה
const yearsWord = (count) => (count > 10 ? 'שנה' : 'שנים')

export default function AgeSection({ appliance, onChange }) {
  const age = getAge(appliance)
  const { lifespan } = getApplianceType(appliance.type)

  return (
    <WizardSection
      number="02.1"
      label="גיל המכשיר"
      title="בן כמה המכשיר?"
      lead="הגיל והמחיר עוזרים להחליט אם התיקון משתלם. לא זוכרים? אפשר לדלג."
    >
      <div className={styles.columns}>
        <FormField
          label="שנת קנייה"
          placeholder="בחרו שנה"
          options={years}
          value={appliance.year}
          onChange={(year) => onChange({ year })}
        />
        {age !== null && (
          <ReadoutStat
            label="גיל המכשיר בשנים"
            value={age === 0 ? 'חדש' : age}
            note={appliance.type && `מכשיר כזה מחזיק בממוצע כ-${lifespan} ${yearsWord(lifespan)}`}
          />
        )}
      </div>
    </WizardSection>
  )
}
