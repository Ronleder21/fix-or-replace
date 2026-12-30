import Button from '../Button/Button.jsx'
import FormField from '../FormField/FormField.jsx'
import { applianceTypes, brands, emptyAppliance, getApplianceType, purchaseYears } from '../../data/appliances.js'
import { useForm } from '../useForm.js'
import styles from './ApplianceForm.module.css'

// The select shows names, and the appliance keeps the id
const types = [...applianceTypes, getApplianceType('other')]
const typeNames = types.map((type) => type.name)

function getErrors({ type, otherName }) {
  const errors = {}
  if (!type) errors.type = 'בחרו סוג מכשיר.'
  if (type === 'other' && !otherName.trim()) errors.otherName = 'כתבו איזה מכשיר זה.'
  return errors
}

// Adds an appliance, or edits the one it gets. `onDelete` shows a delete button.
export default function ApplianceForm({ appliance = emptyAppliance, onSave, onCancel, onDelete }) {
  const { form, values, errors, update, handleSubmit } = useForm(appliance, getErrors, (saved) => {
    onSave(saved)
  })

  return (
    <form ref={form} className={styles.form} noValidate onSubmit={handleSubmit}>
      <div className={styles.fields}>
        <FormField
          label="סוג המכשיר"
          placeholder="בחרו סוג"
          options={typeNames}
          value={values.type && getApplianceType(values.type).name}
          onChange={(name) => update('type', types.find((type) => type.name === name)?.id ?? '')}
          error={errors.type}
        />
        {values.type === 'other' && (
          <FormField
            label="איזה מכשיר?"
            placeholder="לדוגמה: שואב אבק"
            maxLength={40}
            value={values.otherName}
            onChange={(value) => update('otherName', value)}
            error={errors.otherName}
          />
        )}
        <FormField
          label="יצרן"
          placeholder="בחרו יצרן"
          options={brands}
          value={values.brand}
          onChange={(value) => update('brand', value)}
        />
        <FormField
          label="שם / סדרת הדגם"
          placeholder="לדוגמה: Serie 6"
          maxLength={40}
          value={values.series}
          onChange={(value) => update('series', value)}
        />
        <FormField
          label="מק״ט"
          placeholder="לדוגמה: WAN28280IL"
          maxLength={40}
          value={values.modelNumber}
          onChange={(value) => update('modelNumber', value)}
        />
        <FormField
          label="שנת קנייה"
          placeholder="בחרו שנה"
          options={purchaseYears}
          value={values.year}
          onChange={(value) => update('year', value)}
        />
        <FormField
          label="מחיר קנייה (₪)"
          placeholder="לדוגמה: 2400"
          inputMode="numeric"
          maxLength={6}
          value={values.price}
          onChange={(value) => update('price', value.replace(/\D/g, ''))}
        />
      </div>
      <div className={styles.actions}>
        <Button type="submit" variant="secondary">
          שמירת המכשיר
        </Button>
        <Button variant="ghost" onClick={onCancel}>
          ביטול
        </Button>
        {onDelete && (
          <Button variant="text" onClick={onDelete}>
            הסרה מהרשימה
          </Button>
        )}
      </div>
    </form>
  )
}
