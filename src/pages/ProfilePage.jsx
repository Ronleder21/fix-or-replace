import { useState } from 'react'
import Button from '../components/Button/Button.jsx'
import DeleteAccount from '../components/DeleteAccount/DeleteAccount.jsx'
import MyAppliances from '../components/MyAppliances/MyAppliances.jsx'
import PersonalDetails from '../components/PersonalDetails/PersonalDetails.jsx'
import ProfileSection from '../components/ProfileSection/ProfileSection.jsx'
import SectionLabel from '../components/SectionLabel/SectionLabel.jsx'
import ToggleRow from '../components/ToggleRow/ToggleRow.jsx'
import { deleteAppliance, getHistory, keepAppliance, keepNotifications } from '../data/history.js'
import styles from './ProfilePage.module.css'

const notificationTypes = [
  { id: 'email', label: 'התראות באימייל', text: 'סיכומי אבחון ועדכוני פניות לטכנאים' },
  { id: 'whatsapp', label: 'עדכונים בוואטסאפ', text: 'תיאום הגעת טכנאי והתראות בזמן אמת' },
  { id: 'maintenance', label: 'תזכורות תחזוקה', text: 'ניקוי פילטר משאבה ובדיקות תקופתיות' },
]

export default function ProfilePage({ user, onSave, onLogOut, onDelete }) {
  // The functions that change the saved lists return them after the change
  const [{ appliances, notifications }, setHistory] = useState(() => getHistory(user.email))

  return (
    <>
      <header className={styles.header}>
        <div className="container">
          <SectionLabel number="10" line>
            פרופיל
          </SectionLabel>
          <div className={styles.top}>
            <h1 className={styles.title}>ההגדרות שלי</h1>
            <Button variant="ghost" onClick={onLogOut}>
              התנתקות
            </Button>
          </div>
        </div>
      </header>

      <ProfileSection title="פרטים אישיים">
        <PersonalDetails user={user} onSave={onSave} />
      </ProfileSection>

      <ProfileSection id="my-appliances" title="המכשירים שלי">
        <MyAppliances
          appliances={appliances}
          onSave={(appliance) => setHistory(keepAppliance(user.email, appliance))}
          onDelete={(id) => setHistory(deleteAppliance(user.email, id))}
        />
      </ProfileSection>

      <ProfileSection title="התראות">
        <div className={styles.toggles}>
          {notificationTypes.map(({ id, label, text }) => (
            <ToggleRow
              key={id}
              label={label}
              text={text}
              checked={notifications[id] ?? false}
              onChange={(checked) => setHistory(keepNotifications(user.email, { ...notifications, [id]: checked }))}
            />
          ))}
          <p className={styles.note}>הבחירה נשמרת. התראות יישלחו רק כשיהיה לאתר שרת.</p>
        </div>
      </ProfileSection>

      <ProfileSection title="מחיקת חשבון" danger>
        <DeleteAccount onDelete={onDelete} />
      </ProfileSection>
    </>
  )
}
