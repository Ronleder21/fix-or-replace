import { Link } from 'react-router-dom'
import Icon from '../Icon/Icon.jsx'
import { getApplianceName } from '../../data/appliances.js'
import styles from './SavedAppliancePicker.module.css'

const comparedFields = ['type', 'otherName', 'brand', 'series', 'modelNumber', 'year', 'price']

// Side panel of the first wizard step: fills in the details of a saved appliance.
// `appliances` is null for a guest.
export default function SavedAppliancePicker({ appliances, current, onSelect }) {
  return (
    <aside className={styles.panel}>
      <h2 className={styles.title}>המכשירים שלי</h2>
      {appliances === null && (
        <p className={styles.text}>
          <Link to="/login" className={styles.link}>
            התחברו
          </Link>{' '}
          כדי לשמור מכשירים ולבחור מהם באבחון.
        </p>
      )}
      {appliances?.length === 0 && (
        <p className={styles.text}>
          עוד אין מכשירים שמורים.{' '}
          <Link to="/profile#my-appliances" className={styles.link}>
            הוספת מכשיר
          </Link>
        </p>
      )}
      {appliances?.length > 0 && (
        <ul className={styles.list}>
          {appliances.map((appliance) => {
            const selected = comparedFields.every((field) => appliance[field] === current[field])
            const model = [appliance.brand, appliance.series || appliance.modelNumber].filter(Boolean).join(' ')
            return (
              <li key={appliance.id}>
                <button
                  type="button"
                  className={`${styles.item} ${selected ? styles.selected : ''}`}
                  aria-pressed={selected}
                  onClick={() => !selected && onSelect(appliance)}
                >
                  <Icon name={appliance.type === 'other' ? 'diagnose' : appliance.type} />
                  <span className={styles.words}>
                    <span className={styles.name}>{getApplianceName(appliance)}</span>
                    {model && <bdi className={styles.model}>{model}</bdi>}
                  </span>
                  {selected && <Icon name="check" size="sm" />}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </aside>
  )
}
