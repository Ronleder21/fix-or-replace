import { useState } from 'react'
import DataTable from '../DataTable/DataTable.jsx'
import FormField from '../FormField/FormField.jsx'
import { getUsers } from '../../data/accounts.js'
import { formatDate, getHistory } from '../../data/history.js'
import styles from './UsersSection.module.css'

const columns = [
  { key: 'name', label: 'שם' },
  { key: 'email', label: 'אימייל' },
  { key: 'phone', label: 'טלפון' },
  { key: 'city', label: 'עיר' },
  { key: 'joined', label: 'הצטרפות' },
  { key: 'diagnoses', label: 'אבחונים' },
  { key: 'appliances', label: 'מכשירים' },
  { key: 'requests', label: 'פניות' },
]

// Everyone who registered in this browser, with how much they saved
export default function UsersSection() {
  const [users] = useState(getUsers)
  const [text, setText] = useState('')

  if (users.length === 0) return <p>עוד אין משתמשים רשומים בדפדפן הזה.</p>

  const search = text.trim().toLowerCase()
  const rows = users
    .filter((user) => [user.name, user.email, user.phone, user.city].some((value) => value.toLowerCase().includes(search)))
    .map((user) => {
      const { diagnoses, appliances, requests } = getHistory(user.email)
      return {
        id: user.email,
        name: user.name,
        email: <bdi>{user.email}</bdi>,
        phone: user.phone ? <bdi>{user.phone}</bdi> : 'לא צוין',
        city: user.city || 'לא צוין',
        joined: user.createdAt ? <bdi>{formatDate(user.createdAt)}</bdi> : 'לא ידוע',
        diagnoses: diagnoses.length,
        appliances: appliances.length,
        requests: requests.length,
      }
    })

  return (
    <>
      <div className={styles.search}>
        <FormField
          label="חיפוש"
          placeholder="שם, אימייל, טלפון או עיר"
          type="search"
          value={text}
          onChange={setText}
        />
      </div>
      {rows.length > 0 ? (
        <DataTable columns={columns} rows={rows} />
      ) : (
        <p role="status">אין משתמשים שמתאימים לחיפוש.</p>
      )}
    </>
  )
}
