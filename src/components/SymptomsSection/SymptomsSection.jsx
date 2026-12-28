import Button from '../Button/Button.jsx'
import Chip from '../Chip/Chip.jsx'
import FormField from '../FormField/FormField.jsx'
import WizardSection from '../WizardSection/WizardSection.jsx'
import { getSymptoms } from '../../data/symptoms.js'
import styles from './SymptomsSection.module.css'

export default function SymptomsSection({ type, fault, onChange, onNotFound }) {
  function toggle(id) {
    const selected = fault.symptoms.includes(id)
      ? fault.symptoms.filter((item) => item !== id)
      : [...fault.symptoms, id]
    onChange({ symptoms: selected })
  }

  return (
    <WizardSection
      number="03.1"
      label="סימפטומים"
      title="מה קורה למכשיר?"
      lead="בחרו את כל מה שמתאים. אפשר יותר מאחד."
    >
      <div className={styles.grid} role="group" aria-label="סימפטומים אפשריים">
        {getSymptoms(type).map((symptom) => (
          <Chip
            key={symptom.id}
            icon={symptom.id}
            selected={fault.symptoms.includes(symptom.id)}
            onClick={() => toggle(symptom.id)}
          >
            {symptom.name}
          </Chip>
        ))}
      </div>
      <div>
        <Button variant="text" onClick={onNotFound}>
          + לא מצאתי את התקלה ברשימה
        </Button>
      </div>
      <div className={styles.code}>
        <FormField
          label="קוד שגיאה (אם מופיע)"
          placeholder="לדוגמה: E21, F05"
          maxLength={10}
          value={fault.errorCode}
          onChange={(errorCode) => onChange({ errorCode: errorCode.toUpperCase() })}
          code="large"
        />
      </div>
    </WizardSection>
  )
}
