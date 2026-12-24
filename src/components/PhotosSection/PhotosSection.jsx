import { useRef, useState } from 'react'
import Button from '../Button/Button.jsx'
import PhotoUpload from '../PhotoUpload/PhotoUpload.jsx'
import WizardSection from '../WizardSection/WizardSection.jsx'
import styles from './PhotosSection.module.css'

const maxPhotos = 3
const allowedTypes = ['image/jpeg', 'image/png']

// The photos are shown from the browser's memory; nothing is uploaded
export default function PhotosSection({ photos, onChange }) {
  const fileInput = useRef(null)
  const [error, setError] = useState('')
  const isFull = photos.length >= maxPhotos

  function addPhotos(event) {
    const files = [...event.target.files]
    event.target.value = '' // lets the same file be chosen again after removing it
    const images = files.filter((file) => allowedTypes.includes(file.type))
    const added = images.slice(0, maxPhotos - photos.length)

    if (images.length < files.length) setError('אפשר לצרף רק תמונות JPG או PNG.')
    else if (added.length < images.length) setError('אפשר לצרף עד 3 תמונות.')
    else setError('')

    onChange({
      photos: [
        ...photos,
        ...added.map((file) => ({ id: crypto.randomUUID(), url: URL.createObjectURL(file), name: file.name })),
      ],
    })
  }

  function removePhoto(id) {
    setError('')
    onChange({ photos: photos.filter((photo) => photo.id !== id) })
  }

  return (
    <WizardSection number="03.3" label="תמונות">
      <div className={styles.row}>
        <PhotoUpload
          title="צרפו תמונות"
          text="תמונה של התצוגה, מדבקת הדגם או מקום הדליפה עוזרת לנו לדייק. עד 3 תמונות, JPG או PNG."
        >
          <Button variant="ghost" disabled={isFull} onClick={() => fileInput.current.click()}>
            בחירת קבצים
          </Button>
        </PhotoUpload>

        <ul className={styles.photos}>
          {photos.map((photo) => (
            <li key={photo.id} className={styles.photo}>
              <img src={photo.url} alt={photo.name} />
              <button
                type="button"
                className={styles.remove}
                aria-label={`הסרת התמונה: ${photo.name}`}
                onClick={() => removePhoto(photo.id)}
              >
                ×
              </button>
            </li>
          ))}
          {!isFull && (
            <li>
              <button
                type="button"
                className={styles.add}
                aria-label="הוספת תמונה"
                onClick={() => fileInput.current.click()}
              >
                +
              </button>
            </li>
          )}
        </ul>
      </div>
      <input ref={fileInput} type="file" accept={allowedTypes.join()} multiple hidden onChange={addPhotos} />
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </WizardSection>
  )
}
