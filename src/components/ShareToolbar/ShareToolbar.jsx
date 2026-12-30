import { useState } from 'react'
import Button from '../Button/Button.jsx'
import Icon from '../Icon/Icon.jsx'
import styles from './ShareToolbar.module.css'

// `text` is the message that opens in WhatsApp, before the link
export default function ShareToolbar({ text }) {
  const [message, setMessage] = useState('')
  const link = window.location.href

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(link)
      setMessage('הקישור הועתק.')
    } catch {
      setMessage('ההעתקה נחסמה. אפשר להעתיק את הכתובת מהדפדפן.')
    }
  }

  return (
    <div className={styles.bar}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.message} role="status">
          {message}
        </p>
        <div className={styles.actions}>
          <Button variant="ghost" onClick={copyLink}>
            <Icon name="link" size="sm" />
            העתקת קישור
          </Button>
          <Button variant="ghost" href={`https://wa.me/?text=${encodeURIComponent(`${text}\n${link}`)}`}>
            <Icon name="chat" size="sm" />
            שליחה בוואטסאפ
          </Button>
          {/* The browser's print window can save the page as a PDF file */}
          <Button onClick={() => window.print()}>
            <Icon name="download" size="sm" />
            שמירה כ-PDF
          </Button>
        </div>
      </div>
    </div>
  )
}
