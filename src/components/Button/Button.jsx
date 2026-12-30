import { Link } from 'react-router-dom'
import styles from './Button.module.css'

// variant: primary (yellow) | secondary (ink) | ghost (outline)
// | inverse (light, for black sections) | danger (red outline) | text (underlined)
// size="small" fits tables and lists.
// Pass `to` for a page in the site or `href` for another site (opens in a new tab).
// Without them a regular <button> is rendered.
export default function Button({ to, href, variant = 'primary', size, children, ...rest }) {
  const className = `${styles.button} ${styles[variant]} ${size === 'small' ? styles.small : ''}`
  if (to) {
    return (
      <Link to={to} className={className} {...rest}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={className} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" className={className} {...rest}>
      {children}
    </button>
  )
}
