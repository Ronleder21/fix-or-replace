import { useState } from 'react'
import Button from '../Button/Button.jsx'
import styles from './SocialButtons.module.css'

const services = [
  {
    name: 'Google',
    logo: (
      <>
        <path d="M21.8 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.5c-.2 1.2-1 2.3-2 3v2.5h3.2c1.9-1.7 3.1-4.3 3.1-7.3z" />
        <path d="M12 22c2.7 0 5-.9 6.7-2.5l-3.2-2.5c-.9.6-2.1 1-3.5 1-2.7 0-5-1.8-5.8-4.3H2.9v2.6C4.6 19.7 8 22 12 22z" />
        <path d="M6.2 13.7c-.2-.6-.3-1.1-.3-1.7s.1-1.2.3-1.7V7.7H2.9C2.3 9 2 10.5 2 12s.3 3 .9 4.3l3.3-2.6z" />
        <path d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9C17 3 14.7 2 12 2 8 2 4.6 4.3 2.9 7.7l3.3 2.6C7 7.8 9.3 6 12 6z" />
      </>
    ),
  },
  {
    name: 'Apple',
    logo: (
      <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
    ),
  },
]

// `action` is the start of the button text, such as "המשך עם".
// There is no connection to these services; a click only says so.
export default function SocialButtons({ action }) {
  const [clicked, setClicked] = useState('')

  return (
    <div className={styles.group}>
      <p className={styles.divider}>או</p>
      <div className={styles.buttons}>
        {services.map((service) => (
          <Button key={service.name} variant="ghost" onClick={() => setClicked(service.name)}>
            <svg className={styles.logo} viewBox="0 0 24 24" aria-hidden="true">
              {service.logo}
            </svg>
            {action} {service.name}
          </Button>
        ))}
        <p className={styles.message} role="status">
          {clicked && `הכניסה עם ${clicked} עוד לא פעילה.`}
        </p>
      </div>
    </div>
  )
}
