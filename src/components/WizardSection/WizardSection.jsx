import SectionLabel from '../SectionLabel/SectionLabel.jsx'
import styles from './WizardSection.module.css'

// One question block in the wizard. `title` is the main heading of the step.
export default function WizardSection({ number, label, title, lead, children }) {
  return (
    <section className={styles.section}>
      <SectionLabel number={number} line>
        {label}
      </SectionLabel>
      {title && (
        <div>
          <h1 className={styles.title}>{title}</h1>
          {lead && <p className={styles.lead}>{lead}</p>}
        </div>
      )}
      {children}
    </section>
  )
}
