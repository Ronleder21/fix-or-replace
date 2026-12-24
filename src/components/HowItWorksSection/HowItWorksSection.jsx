import Icon from '../Icon/Icon.jsx'
import SectionLabel from '../SectionLabel/SectionLabel.jsx'
import ProcessLines from './ProcessLines.jsx'
import styles from './HowItWorksSection.module.css'

const steps = [
  {
    number: '01',
    title: 'בוחרים מכשיר',
    text: 'סוג המכשיר, היצרן ושנת הדגם, בלי מונחים טכניים.',
    icon: 'washer',
  },
  {
    number: '02',
    title: 'מתארים את התקלה',
    text: 'בוחרים סימפטומים מרשימה פשוטה, ואם יש, גם קוד שגיאה.',
    icon: 'diagnose',
  },
  {
    number: '03',
    title: 'מקבלים החלטה',
    text: 'לתקן לבד, להזמין טכנאי או להחליף, עם ציון כדאיות ועלויות.',
    icon: 'scale',
  },
]

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className={styles.section}>
      <div className="container">
        <div className={styles.heading}>
          <SectionLabel number="01">איך זה עובד</SectionLabel>
          <h2 className={styles.title}>שלושה שלבים קצרים עד לתשובה</h2>
        </div>

        <div className={styles.diagram}>
          <ProcessLines />
          <ol className={styles.steps}>
            {steps.map((step) => (
              <li key={step.number} className={styles.step}>
                <span className={styles.icon}>
                  <Icon name={step.icon} size="lg" />
                </span>
                <h3 className={styles.stepTitle}>
                  <span>{step.number}</span> {step.title}
                </h3>
                <p className={styles.stepText}>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
