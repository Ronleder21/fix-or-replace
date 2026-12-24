import ApplianceDetails from '../ApplianceDetails/ApplianceDetails.jsx'
import styles from './WizardSummary.module.css'

export default function WizardSummary({ appliance, step, total }) {
  return (
    <aside className={styles.summary}>
      <h2 className={styles.title}>האבחון שלך עד עכשיו</h2>
      <ApplianceDetails appliance={appliance} />
      <p className={styles.step} dir="ltr">
        Step 0{step} / 0{total}
        <span className={styles.dot} aria-hidden="true" />
      </p>
    </aside>
  )
}
