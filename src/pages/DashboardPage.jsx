import Button from '../components/Button/Button.jsx'
import DiagnosisCard from '../components/DiagnosisCard/DiagnosisCard.jsx'
import ReadoutStat from '../components/ReadoutStat/ReadoutStat.jsx'
import RequestsTable from '../components/RequestsTable/RequestsTable.jsx'
import SectionLabel from '../components/SectionLabel/SectionLabel.jsx'
import { formatPrice } from '../data/appliances.js'
import { getDiagnosis, getSaving } from '../data/diagnosis.js'
import { getHistory } from '../data/history.js'
import styles from './DashboardPage.module.css'

export default function DashboardPage({ user }) {
  const { diagnoses, requests } = getHistory(user.email)
  const saving = diagnoses.reduce((sum, item) => sum + getSaving(getDiagnosis(item)), 0)

  return (
    <>
      <section className={styles.section}>
        <div className={`container ${styles.content}`}>
          <SectionLabel number="08" line>
            האזור האישי
          </SectionLabel>
          <div className={styles.header}>
            <h1 className={styles.title}>שלום, {user.name.split(' ')[0]}.</h1>
            <div className={styles.actions}>
              <Button to="/diagnosis/appliance">פתיחת אבחון ←</Button>
              <Button to="/profile" variant="ghost">
                הגדרות
              </Button>
            </div>
          </div>
          <div className={styles.stats}>
            <ReadoutStat label="אבחונים" value={diagnoses.length} />
            <ReadoutStat label="חיסכון משוער בתיקון עצמי" value={formatPrice(saving)} />
            <ReadoutStat label="פניות לטכנאי" value={requests.length} />
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.diagnoses}`}>
        <div className={`container ${styles.content}`}>
          <SectionLabel number="01" line>
            היסטוריה
          </SectionLabel>
          <h2 className={styles.heading}>האבחונים שלי</h2>
          {diagnoses.length > 0 ? (
            <ul className={styles.cards}>
              {diagnoses.map((diagnosis) => (
                <DiagnosisCard key={diagnosis.id} diagnosis={diagnosis} />
              ))}
            </ul>
          ) : (
            <p>עוד אין אבחונים. התחילו את הראשון, והוא יישמר כאן.</p>
          )}
        </div>
      </section>

      <section className={styles.section}>
        <div className={`container ${styles.content}`}>
          <SectionLabel number="02" line>
            טכנאים
          </SectionLabel>
          <h2 className={styles.heading}>הפניות שלי</h2>
          {requests.length > 0 ? <RequestsTable requests={requests} /> : <p>עוד אין פניות לטכנאי.</p>}
        </div>
      </section>
    </>
  )
}
