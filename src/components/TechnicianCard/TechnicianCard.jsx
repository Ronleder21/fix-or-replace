import Button from '../Button/Button.jsx'
import styles from './TechnicianCard.module.css'

export default function TechnicianCard() {
  return (
    <article className={styles.card}>
      <h2 className={styles.title}>לא הצלחתם? הזמינו טכנאי</h2>
      <p>נעביר לטכנאי את כל פרטי האבחון.</p>
      <div>
        <Button to="/technician" variant="inverse">
          מצאו טכנאי ←
        </Button>
      </div>
    </article>
  )
}
