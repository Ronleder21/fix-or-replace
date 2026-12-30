import Button from '../Button/Button.jsx'
import styles from './PhotoBanner.module.css'

// Black text block next to a photo, with one or two buttons
export default function PhotoBanner({
  id,
  label,
  title,
  text,
  buttonLabel,
  buttonTo,
  buttonVariant = 'primary',
  secondLabel,
  secondTo,
  image,
  imageAlt,
}) {
  return (
    <section id={id} className={styles.section}>
      <div className="container">
        <div className={styles.banner}>
          <div className={styles.text}>
            <p className={styles.label} dir="ltr">
              <span className={styles.dot} aria-hidden="true" />
              {label}
            </p>
            <div>
              <h2 className={styles.title}>{title}</h2>
              {text && <p className={styles.lead}>{text}</p>}
            </div>
            <div className={styles.actions}>
              <Button to={buttonTo} variant={buttonVariant}>
                {buttonLabel}
              </Button>
              {secondTo && (
                <Button to={secondTo} variant="inverse">
                  {secondLabel}
                </Button>
              )}
            </div>
          </div>
          <img className={styles.image} src={image} alt={imageAlt} />
        </div>
      </div>
    </section>
  )
}
