import { getApplianceName } from '../../data/appliances.js'
import styles from './ApplianceDetails.module.css'

// Short list of what is known about the appliance. Empty details are left out.
export default function ApplianceDetails({ appliance }) {
  const rows = [
    { label: 'סוג המוצר', value: getApplianceName(appliance) },
    { label: 'יצרן', value: appliance.brand },
    { label: 'שם הדגם', value: appliance.series },
    { label: 'מק״ט', value: appliance.modelNumber },
    { label: 'מספר סידורי', value: appliance.serial },
  ].filter((row) => row.value)

  return (
    <dl className={styles.list}>
      {rows.map((row) => (
        <div key={row.label} className={styles.row}>
          <dt>{row.label}:</dt>
          <dd>
            <bdi>{row.value}</bdi>
          </dd>
        </div>
      ))}
    </dl>
  )
}
