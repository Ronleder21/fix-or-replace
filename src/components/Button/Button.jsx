import { Link } from 'react-router-dom'
import styles from './Button.module.css'

// variant: primary (yellow) | secondary (ink) | ghost (outline)
// | inverse (light, for black sections) | text (underlined)
// Pass `to` for navigation; without it a regular <button> is rendered.
export default function Button({ to, variant = 'primary', children, ...rest }) {
  const className = `${styles.button} ${styles[variant]}`
  if (to) {
    return (
      <Link to={to} className={className} {...rest}>
        {children}
      </Link>
    )
  }
  return (
    <button type="button" className={className} {...rest}>
      {children}
    </button>
  )
}
