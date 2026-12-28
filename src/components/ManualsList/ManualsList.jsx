import Button from '../Button/Button.jsx'
import Icon from '../Icon/Icon.jsx'
import { getSearchUrl } from '../../data/appliances.js'
import styles from './ManualsList.module.css'

const manuals = [
  { name: 'חוברת הוראות שימוש', search: 'user manual PDF' },
  { name: 'חוברת התקנה', search: 'installation manual PDF' },
  { name: 'מדריך שירות', search: 'service manual PDF', forPros: true },
]

// Real files need the manufacturers' sites, so for now each button searches for
// the manual of this model
export default function ManualsList({ appliance }) {
  const { brand, series, modelNumber } = appliance
  const model = modelNumber || series

  return (
    <article className={styles.card}>
      <h2 className={styles.title}>מסמכי יצרן</h2>
      {brand || model ? (
        <>
          <p className={styles.text}>
            חוברות של <bdi>{[brand, model].filter(Boolean).join(' ')}</bdi>
          </p>
          <ul className={styles.list}>
            {manuals.map((manual) => (
              <li key={manual.name} className={styles.manual}>
                <Icon name="document" />
                <div className={styles.name}>
                  <p>{manual.name}</p>
                  {manual.forPros && <p className={styles.text}>לאנשי מקצוע</p>}
                </div>
                <Button
                  href={getSearchUrl(manual.search, appliance)}
                  variant="text"
                  aria-label={`חיפוש ${manual.name}`}
                >
                  חיפוש ←
                </Button>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <>
          <p className={styles.text}>כדי למצוא את החוברות צריך לדעת מה היצרן או הדגם.</p>
          <div>
            <Button to="/diagnosis/appliance" state={{ keepAnswers: true }} variant="ghost">
              הוספת דגם
            </Button>
          </div>
        </>
      )}
    </article>
  )
}
