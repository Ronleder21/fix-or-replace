import { useRef, useState } from 'react'
import Button from '../Button/Button.jsx'
import Icon from '../Icon/Icon.jsx'
import styles from './PhotoUpload.module.css'

// The photo stays in the browser; nothing is uploaded at this stage.
// `result` is the message shown after a photo was chosen.
export default function PhotoUpload({ title, text, result, onSelect }) {
  const cameraInput = useRef(null)
  const fileInput = useRef(null)
  const [fileName, setFileName] = useState('')

  function handleChange(event) {
    const file = event.target.files[0]
    if (!file) return
    setFileName(file.name)
    onSelect?.(file)
  }

  return (
    <div>
      <div className={styles.box}>
        <div className={styles.info}>
          <Icon name="camera" />
          <div>
            <h2 className={styles.title}>{title}</h2>
            <p className={styles.text}>{text}</p>
          </div>
        </div>
        <div className={styles.actions}>
          <Button variant="ghost" onClick={() => cameraInput.current.click()}>
            צילום
          </Button>
          <Button variant="ghost" onClick={() => fileInput.current.click()}>
            העלאת תמונה
          </Button>
          <input ref={cameraInput} type="file" accept="image/*" capture="environment" hidden onChange={handleChange} />
          <input ref={fileInput} type="file" accept="image/*" hidden onChange={handleChange} />
        </div>
      </div>

      <div role="status">
        {fileName && (
          <p className={styles.result}>
            <Icon name="check" size="sm" />
            <span>
              {result} <bdi className={styles.file}>({fileName})</bdi>
            </span>
          </p>
        )}
      </div>
    </div>
  )
}
