import { formatPrice, getApplianceName, getCurrentValue } from '../../data/appliances.js'
import styles from './ApplianceDetails.module.css'

// Short list of what is known about the appliance. Empty details are left out.
export default function ApplianceDetails({ appliance }) {
  const currentValue = getCurrentValue(appliance)
  const rows = [
    { label: 'סוג המוצר', value: getApplianceName(appliance) },
    { label: 'יצרן', value: appliance.brand },
    { label: 'שם הדגם', value: appliance.series },
    { label: 'מק״ט', value: appliance.modelNumber },
    { label: 'מספר סידורי', value: appliance.serial },
    { label: 'שנת קנייה', value: appliance.year },
    { label: 'ערך כספי נוכחי', value: currentValue && formatPrice(currentValue), highlight: true },
  ].filter((row) => row.value)

  if (rows.length === 0) return <p className={styles.empty}>עוד לא מילאתם פרטים.</p>

  return (
    <dl className={styles.list}>
      {rows.map((row) => (
        <div key={row.label} className={styles.row}>
          <dt>{row.label}:</dt>
          <dd>
            <bdi className={row.highlight ? styles.highlight : undefined}>{row.value}</bdi>
          </dd>
        </div>
      ))}
    </dl>
  )
}
