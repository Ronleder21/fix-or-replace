import Button from '../Button/Button.jsx'
import Icon from '../Icon/Icon.jsx'
import VerdictBadge from '../VerdictBadge/VerdictBadge.jsx'
import { getApplianceName, getApplianceType } from '../../data/appliances.js'
import { getDiagnosis } from '../../data/diagnosis.js'
import { formatDate } from '../../data/history.js'
import { saveAnswers } from '../../data/savedAnswers.js'
import { getSharePath } from '../../data/shareLink.js'
import styles from './DiagnosisCard.module.css'

// One saved diagnosis, with its result and a document to share
export default function DiagnosisCard({ diagnosis }) {
  const { appliance, date } = diagnosis
  const type = getApplianceType(appliance.type).id
  const model = [appliance.brand, appliance.series, appliance.modelNumber].filter(Boolean).join(' ')

  return (
    <li className={styles.card}>
      <div className={styles.top}>
        <span className={styles.icon}>
          <Icon name={type === 'other' ? 'diagnose' : type} />
        </span>
        <VerdictBadge verdict={getDiagnosis(diagnosis).verdict} />
      </div>
      <div className={styles.details}>
        <h3 className={styles.name}>{getApplianceName(appliance)}</h3>
        {model && (
          <p>
            דגם: <bdi>{model}</bdi>
          </p>
        )}
        <p>
          תאריך: <bdi>{formatDate(date)}</bdi>
        </p>
      </div>
      <div className={styles.actions}>
        {/* The result page shows the saved answers, so they are switched to this diagnosis */}
        <Button to="/diagnosis/result" variant="ghost" onClick={() => saveAnswers(diagnosis)}>
          פתיחה
        </Button>
        <Button to={getSharePath(diagnosis)} variant="ghost">
          <Icon name="document" size="sm" />
          מסמך לשיתוף
        </Button>
      </div>
    </li>
  )
}
