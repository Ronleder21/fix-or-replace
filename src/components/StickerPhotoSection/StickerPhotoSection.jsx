import { useRef, useState } from 'react'
import Button from '../Button/Button.jsx'
import Icon from '../Icon/Icon.jsx'
import PhotoUpload from '../PhotoUpload/PhotoUpload.jsx'
import WizardSection from '../WizardSection/WizardSection.jsx'
import styles from './StickerPhotoSection.module.css'

// Demo only: the photo stays in the browser and the result is always the same example
export default function StickerPhotoSection({ onSelect }) {
  const cameraInput = useRef(null)
  const fileInput = useRef(null)
  const [fileName, setFileName] = useState('')

  function handleChange(event) {
    const file = event.target.files[0]
    if (!file) return
    setFileName(file.name)
    onSelect()
  }

  return (
    <WizardSection number="01.2" label="זיהוי מהיר בצילום">
      <PhotoUpload title="צלמו את מדבקת הדגם" text="נזהה את היצרן, הדגם והמק״ט אוטומטית">
        <Button variant="ghost" onClick={() => cameraInput.current.click()}>
          צילום
        </Button>
        <Button variant="ghost" onClick={() => fileInput.current.click()}>
          העלאת תמונה
        </Button>
        <input ref={cameraInput} type="file" accept="image/*" capture="environment" hidden onChange={handleChange} />
        <input ref={fileInput} type="file" accept="image/*" hidden onChange={handleChange} />
      </PhotoUpload>

      {fileName && (
        <p className={styles.result} role="status">
          <Icon name="check" size="sm" />
          <span>
            זוהה לדוגמה: <bdi>Bosch Serie 6 · WAN28280IL · FD 9905</bdi>{' '}
            <bdi className={styles.file}>({fileName})</bdi>
          </span>
        </p>
      )}
    </WizardSection>
  )
}
