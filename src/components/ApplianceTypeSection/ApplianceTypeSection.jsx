import ApplianceCard from '../ApplianceCard/ApplianceCard.jsx'
import Button from '../Button/Button.jsx'
import FormField from '../FormField/FormField.jsx'
import SectionLabel from '../SectionLabel/SectionLabel.jsx'
import { applianceTypes } from '../../data/appliances.js'
import styles from './ApplianceTypeSection.module.css'

export default function ApplianceTypeSection({ type, otherName, onSelect, onOtherNameChange }) {
  return (
    <section className={styles.section}>
      <SectionLabel number="01.1" line>
        סוג המכשיר
      </SectionLabel>
      <h1 className={styles.title}>איזה מכשיר התקלקל?</h1>

      <div className={styles.grid} role="group" aria-label="בחירת סוג מכשיר">
        {applianceTypes.map((item) => (
          <ApplianceCard
            key={item.id}
            name={item.name}
            icon={item.id}
            selected={item.id === type}
            onSelect={() => onSelect(item.id)}
          />
        ))}
      </div>

      {type === 'other' ? (
        <FormField
          label="איזה מכשיר?"
          placeholder="לדוגמה: שואב אבק"
          value={otherName}
          onChange={onOtherNameChange}
          autoFocus
        />
      ) : (
        <div>
          <Button variant="text" onClick={() => onSelect('other')}>
            + מכשיר אחר
          </Button>
        </div>
      )}
    </section>
  )
}
