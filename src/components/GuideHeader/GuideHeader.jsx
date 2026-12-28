import ApplianceDetails from '../ApplianceDetails/ApplianceDetails.jsx'
import SectionLabel from '../SectionLabel/SectionLabel.jsx'
import { formatPriceRange } from '../../data/appliances.js'
import styles from './GuideHeader.module.css'

// `children` is an optional note under the appliance details
export default function GuideHeader({ guide, appliance, cost, children }) {
  // The guide needs only what identifies the appliance
  const { type, otherName, brand, series, modelNumber } = appliance

  return (
    <section>
      <div className="container">
        <div className={styles.header}>
          <SectionLabel number="06" line>
            מדריך תיקון
          </SectionLabel>
          <h1 className={styles.title}>{guide.title}</h1>
          <ApplianceDetails appliance={{ type, otherName, brand, series, modelNumber }} />
          {children}
          <div className={styles.meta}>
            <ul className={styles.tags}>
              <li>קושי: {guide.difficulty}</li>
              <li>זמן: {guide.minutes} דק׳</li>
              <li>
                עלות: <bdi>{formatPriceRange(cost)}</bdi>
              </li>
            </ul>
            <p>
              <span className={styles.muted}>כלים:</span> {guide.tools}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
