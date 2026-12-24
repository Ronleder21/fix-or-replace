import Button from '../Button/Button.jsx'
import styles from './PhotoBanner.module.css'

// Black text block next to a photo
export default function PhotoBanner({ id, label, title, buttonLabel, buttonTo, image, imageAlt }) {
  return (
    <section id={id} className={styles.section}>
      <div className="container">
        <div className={styles.banner}>
          <div className={styles.text}>
            <p className={styles.label} dir="ltr">
              <span className={styles.dot} aria-hidden="true" />
              {label}
            </p>
            <h2 className={styles.title}>{title}</h2>
            <div>
              <Button to={buttonTo}>{buttonLabel}</Button>
            </div>
          </div>
          <img className={styles.image} src={image} alt={imageAlt} />
        </div>
      </div>
    </section>
  )
}
