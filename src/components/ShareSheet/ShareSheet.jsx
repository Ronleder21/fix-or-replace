import ApplianceDetails from '../ApplianceDetails/ApplianceDetails.jsx'
import CauseList from '../CauseList/CauseList.jsx'
import CostComparison from '../CostComparison/CostComparison.jsx'
import ScorePanel from '../ScorePanel/ScorePanel.jsx'
import { getExplanation, verdictTitles } from '../../data/diagnosis.js'
import { formatDate } from '../../data/history.js'
import styles from './ShareSheet.module.css'

// The document itself, one paper page that can be printed or saved as a PDF
export default function ShareSheet({ date, appliance, diagnosis }) {
  const { verdict, summary, warning, score, errorCode, module, causes } = diagnosis

  return (
    <article className={styles.sheet}>
      <header className={styles.header}>
        <div>
          <p className={styles.logo} dir="ltr">
            Fix or Replace
          </p>
          <h1 className={styles.title}>סיכום אבחון</h1>
        </div>
        <p className={styles.date}>
          <bdi>{formatDate(date)}</bdi>
        </p>
      </header>

      <ApplianceDetails appliance={appliance} />

      <section className={styles.result}>
        <div className={styles.verdict}>
          <h2 className={styles.verdictTitle}>
            <span>{verdictTitles[verdict]}</span>
          </h2>
          <p>
            {summary} {getExplanation(diagnosis)}
          </p>
          {warning && <p className={styles.warning}>{warning}</p>}
        </div>
        <ScorePanel score={score} verdict={verdict} errorCode={errorCode} module={module} animated={false} />
      </section>

      <CostComparison diagnosis={diagnosis} />
      <CauseList causes={causes} />

      <footer className={styles.footer}>המחירים והאחוזים הם הערכה לדוגמה, ולא מחליפים בדיקה של איש מקצוע.</footer>
    </article>
  )
}
