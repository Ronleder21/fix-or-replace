import Button from '../Button/Button.jsx'
import FormField from '../FormField/FormField.jsx'
import ReadoutStat from '../ReadoutStat/ReadoutStat.jsx'
import WizardSection from '../WizardSection/WizardSection.jsx'
import { formatPrice, getApplianceType, getCurrentValue } from '../../data/appliances.js'
import styles from './PriceSection.module.css'

export default function PriceSection({ appliance, onChange }) {
  const { averagePrice } = getApplianceType(appliance.type)
  const currentValue = getCurrentValue(appliance)

  return (
    <WizardSection number="02.2" label="מחיר">
      <div className={styles.columns}>
        <div className={styles.price}>
          <FormField
            label="כמה שילמתם עליו? (₪)"
            placeholder="לדוגמה: 2400"
            inputMode="numeric"
            maxLength={6}
            value={appliance.price}
            onChange={(price) => onChange({ price: price.replace(/\D/g, '') })}
          />
          {appliance.type && (
            <Button variant="text" onClick={() => onChange({ price: String(averagePrice) })}>
              לא זוכרים? השתמשו במחיר ממוצע ({formatPrice(averagePrice)})
            </Button>
          )}
        </div>
        {currentValue !== null && (
          <ReadoutStat
            label="ערך כספי נוכחי"
            value={formatPrice(currentValue)}
            note="הערכה לפי מחיר הקנייה והגיל"
          />
        )}
      </div>
    </WizardSection>
  )
}
