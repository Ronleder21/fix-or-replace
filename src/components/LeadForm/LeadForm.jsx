import Button from '../Button/Button.jsx'
import FormField from '../FormField/FormField.jsx'
import { applianceTypes } from '../../data/appliances.js'
import { cities, visitTimes } from '../../data/technicianRequest.js'
import { useForm } from '../useForm.js'
import styles from './LeadForm.module.css'

const emptyLead = { appliance: '', city: '', time: '' }
const applianceNames = applianceTypes.map((type) => type.name)

function getErrors({ appliance, city }) {
  const errors = {}
  if (!appliance) errors.appliance = 'בחרו מכשיר.'
  if (!city) errors.city = 'בחרו עיר.'
  return errors
}

// Adds a request that came in by phone, for example
export default function LeadForm({ onSave, onCancel }) {
  const { form, values, errors, update, handleSubmit } = useForm(emptyLead, getErrors, (lead) => {
    onSave(lead)
  })

  return (
    <form ref={form} className={styles.form} noValidate onSubmit={handleSubmit}>
      <div className={styles.fields}>
        <FormField
          label="מכשיר"
          placeholder="בחרו מכשיר"
          options={applianceNames}
          value={values.appliance}
          onChange={(value) => update('appliance', value)}
          error={errors.appliance}
        />
        <FormField
          label="עיר"
          placeholder="בחרו עיר"
          options={cities}
          value={values.city}
          onChange={(value) => update('city', value)}
          error={errors.city}
        />
        <FormField
          label="זמן נוח (לא חובה)"
          placeholder="לא צוין"
          options={visitTimes}
          value={values.time}
          onChange={(value) => update('time', value)}
        />
      </div>
      <div className={styles.actions}>
        <Button type="submit">שמירת הפנייה</Button>
        <Button variant="ghost" onClick={onCancel}>
          ביטול
        </Button>
      </div>
    </form>
  )
}
