import FormField from '../FormField/FormField.jsx'
import Icon from '../Icon/Icon.jsx'
import SectionLabel from '../SectionLabel/SectionLabel.jsx'
import StickerDrawing from './StickerDrawing.jsx'
import styles from './IdentifiersSection.module.css'

const fields = [
  { key: 'modelNumber', label: 'מק״ט / מספר דגם (Model No. / E-Nr)', placeholder: 'מופיע בראש המדבקה' },
  { key: 'serial', label: 'מספר סידורי (Serial No. / FD)', placeholder: 'ייחודי לכל מכשיר' },
  { key: 'productCode', label: 'קוד מוצר (Product Code / PNC)', placeholder: 'לדוגמה: 914 535 210' },
  { key: 'barcode', label: 'ברקוד (EAN)', placeholder: '13 ספרות' },
  { key: 'energyCode', label: 'קוד אנרגיה (EPREL / QR)', placeholder: 'מתוך תווית האנרגיה' },
  { key: 'productionDate', label: 'תאריך ייצור (אם מופיע)', placeholder: 'חודש ושנה' },
]

// Optional details, closed by default to keep the step short
export default function IdentifiersSection({ appliance, onChange }) {
  return (
    <section className={styles.section}>
      <SectionLabel number="01.4" line>
        מזהים טכניים
      </SectionLabel>

      <details className={styles.details}>
        <summary className={styles.summary}>
          <span>
            <span className={styles.title}>פרטים נוספים</span>
            <span className={styles.note}>לא חובה, אבל משפר את הדיוק</span>
          </span>
          <span className={styles.arrow}>
            <Icon name="chevronDown" />
          </span>
        </summary>

        <div className={styles.body}>
          <p className={styles.help}>
            אפשר למצוא את המספרים על מדבקת הדגם, בדרך כלל בתוך הדלת, בגב המכשיר או במגירת האבקה.
          </p>
          <div className={styles.columns}>
            <div className={styles.fields}>
              {fields.map((field) => (
                <FormField
                  key={field.key}
                  label={field.label}
                  placeholder={field.placeholder}
                  value={appliance[field.key]}
                  onChange={(value) => onChange({ [field.key]: value })}
                  code
                />
              ))}
            </div>
            <StickerDrawing />
          </div>
        </div>
      </details>
    </section>
  )
}
