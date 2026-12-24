import FormField from '../FormField/FormField.jsx'
import WizardSection from '../WizardSection/WizardSection.jsx'

export default function DescriptionSection({ description, onChange, inputRef }) {
  return (
    <WizardSection number="03.2" label="תיאור">
      <FormField
        ref={inputRef}
        label="תארו את התקלה במילים שלכם (לא חובה)"
        placeholder="למשל: באמצע הכביסה המכונה עצרה, המים נשארו בתוף והופיע E21 בתצוגה…"
        maxLength={500}
        value={description}
        onChange={(value) => onChange({ description: value })}
        multiline
      />
    </WizardSection>
  )
}
