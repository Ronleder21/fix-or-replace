import ApplianceDetails from '../ApplianceDetails/ApplianceDetails.jsx'
import styles from './WizardSummary.module.css'

export default function WizardSummary({ appliance, step, total }) {
  // Age and price are asked in step 2, so they are not shown before it
  const known = step === 1 ? { ...appliance, year: '', price: '' } : appliance

  return (
    <aside className={styles.summary}>
      <h2 className={styles.title}>האבחון שלך עד עכשיו</h2>
      <ApplianceDetails appliance={known} />
      <p className={styles.step} dir="ltr">
        Step 0{step} / 0{total}
        <span className={styles.dot} aria-hidden="true" />
      </p>
    </aside>
  )
}
