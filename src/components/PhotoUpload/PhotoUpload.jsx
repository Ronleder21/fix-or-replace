import Icon from '../Icon/Icon.jsx'
import styles from './PhotoUpload.module.css'

// Dashed box that invites a photo. The buttons are passed as children.
export default function PhotoUpload({ title, text, children }) {
  return (
    <div className={styles.box}>
      <div className={styles.info}>
        <Icon name="camera" />
        <div>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.text}>{text}</p>
        </div>
      </div>
      <div className={styles.actions}>{children}</div>
    </div>
  )
}
