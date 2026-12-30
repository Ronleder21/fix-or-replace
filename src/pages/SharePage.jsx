import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import EmptyMessage from '../components/EmptyMessage/EmptyMessage.jsx'
import ShareSheet from '../components/ShareSheet/ShareSheet.jsx'
import ShareToolbar from '../components/ShareToolbar/ShareToolbar.jsx'
import { getApplianceName } from '../data/appliances.js'
import { getDiagnosis, verdictTitles } from '../data/diagnosis.js'
import { readShareToken } from '../data/shareLink.js'
import styles from './SharePage.module.css'

export default function SharePage() {
  const shared = readShareToken(useParams().token)
  const name = shared ? `סיכום אבחון ${getApplianceName(shared.appliance)}` : ''

  // The browser uses the page title as the name of the PDF file
  useEffect(() => {
    if (!name) return undefined
    const previous = document.title
    document.title = name
    return () => {
      document.title = previous
    }
  }, [name])

  if (!shared) {
    return (
      <EmptyMessage
        title="המסמך לא נמצא."
        text="הקישור לא שלם. בקשו לשלוח אותו שוב, או התחילו אבחון חדש."
        buttonLabel="התחל אבחון ←"
        buttonTo="/diagnosis/appliance"
      />
    )
  }

  const diagnosis = getDiagnosis(shared)

  return (
    <>
      <ShareToolbar text={`${name}. ההמלצה: ${verdictTitles[diagnosis.verdict]}`} />
      <div className={styles.desk}>
        <div className="container">
          <ShareSheet date={shared.date} appliance={shared.appliance} diagnosis={diagnosis} />
        </div>
      </div>
    </>
  )
}
