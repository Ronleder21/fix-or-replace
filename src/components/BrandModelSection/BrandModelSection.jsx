import Button from '../Button/Button.jsx'
import FormField from '../FormField/FormField.jsx'
import SectionLabel from '../SectionLabel/SectionLabel.jsx'
import { brands, demoAppliance } from '../../data/appliances.js'
import styles from './BrandModelSection.module.css'

export default function BrandModelSection({ appliance, onChange }) {
  // One example suggestion, until there is a real model list
  const showSuggestion =
    appliance.type === demoAppliance.type &&
    appliance.brand === demoAppliance.brand &&
    appliance.series === demoAppliance.series &&
    !appliance.modelNumber

  return (
    <section className={styles.section}>
      <SectionLabel number="01.3" line>
        יצרן ודגם
      </SectionLabel>

      <div className={styles.fields}>
        <FormField
          label="יצרן"
          placeholder="בחרו יצרן"
          options={brands}
          value={appliance.brand}
          onChange={(brand) => onChange({ brand })}
        />
        <FormField
          label="שם / סדרת הדגם"
          placeholder="לדוגמה: Serie 6"
          value={appliance.series}
          onChange={(series) => onChange({ series })}
        />
      </div>

      {showSuggestion && (
        <div className={styles.suggestion}>
          <p>
            האם התכוונתם ל-<bdi className={styles.model}>Bosch Serie 6 WAN28280IL</bdi>?
          </p>
          <Button variant="secondary" onClick={() => onChange({ modelNumber: demoAppliance.modelNumber })}>
            כן, זה הדגם
          </Button>
        </div>
      )}
    </section>
  )
}
