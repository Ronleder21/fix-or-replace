import Chip from '../Chip/Chip.jsx'
import WizardSection from '../WizardSection/WizardSection.jsx'
import styles from './WarrantySection.module.css'

const options = [
  { id: 'yes', label: 'כן' },
  { id: 'no', label: 'לא' },
  { id: 'unknown', label: 'לא בטוחים' },
]

export default function WarrantySection({ warranty, onChange }) {
  return (
    <WizardSection number="02.3" label="אחריות">
      <h2 className={styles.title}>המכשיר עדיין באחריות?</h2>
      <div className={styles.options} role="group" aria-label="אחריות">
        {options.map((option) => (
          <Chip
            key={option.id}
            selected={option.id === warranty}
            onClick={() => onChange({ warranty: option.id })}
          >
            {option.label}
          </Chip>
        ))}
      </div>
      {warranty === 'yes' && (
        <p className={styles.note} role="status">
          כדאי לפנות קודם ליצרן או לחנות. תיקון עצמי עלול לבטל את האחריות.
        </p>
      )}
      {warranty === 'unknown' && (
        <p className={styles.note} role="status">
          אפשר לבדוק בחשבונית הקנייה או בתעודת האחריות.
        </p>
      )}
    </WizardSection>
  )
}
