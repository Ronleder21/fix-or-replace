import { useState } from 'react'
import ApplianceDetails from '../ApplianceDetails/ApplianceDetails.jsx'
import ApplianceForm from '../ApplianceForm/ApplianceForm.jsx'
import Button from '../Button/Button.jsx'
import { getApplianceName } from '../../data/appliances.js'
import styles from './MyAppliances.module.css'

// The saved appliances, with one form open at a time
export default function MyAppliances({ appliances, onSave, onDelete }) {
  // The id of the appliance that is edited, 'new', or null
  const [open, setOpen] = useState(null)

  const close = () => setOpen(null)

  function save(appliance) {
    onSave(appliance)
    close()
  }

  return (
    <div className={styles.section}>
      {appliances.length > 0 ? (
        <ul className={styles.list}>
          {appliances.map((appliance) => (
            <li key={appliance.id} className={styles.item}>
              {open === appliance.id ? (
                <ApplianceForm
                  appliance={appliance}
                  onSave={save}
                  onCancel={close}
                  onDelete={() => {
                    onDelete(appliance.id)
                    close()
                  }}
                />
              ) : (
                <div className={styles.row}>
                  <ApplianceDetails appliance={appliance} />
                  <Button
                    variant="ghost"
                    size="small"
                    aria-label={`עריכת ${getApplianceName(appliance)}`}
                    onClick={() => setOpen(appliance.id)}
                  >
                    עריכה
                  </Button>
                </div>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p>עוד לא שמרתם מכשירים. מכשיר שמור אפשר לבחור באבחון בלחיצה אחת.</p>
      )}

      {open === 'new' ? (
        <ApplianceForm onSave={save} onCancel={close} />
      ) : (
        <div>
          <Button variant="ghost" size="small" onClick={() => setOpen('new')}>
            + הוספת מכשיר
          </Button>
        </div>
      )}
    </div>
  )
}
