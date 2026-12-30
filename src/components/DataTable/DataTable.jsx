import { Fragment } from 'react'
import styles from './DataTable.module.css'

// columns: [{ key, label }]. rows: [{ id, [key]: text or element, details }].
// `details` opens a full-width line under the row.
// On narrow screens every row turns into a small list, with the column names next to the values.
export default function DataTable({ columns, rows }) {
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          {columns.map((column) => (
            <th key={column.key} scope="col">
              {column.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <Fragment key={row.id}>
            <tr>
              {columns.map((column) => (
                <td key={column.key} data-label={column.label}>
                  <div>{row[column.key]}</div>
                </td>
              ))}
            </tr>
            {row.details && (
              <tr className={styles.details}>
                <td colSpan={columns.length}>{row.details}</td>
              </tr>
            )}
          </Fragment>
        ))}
      </tbody>
    </table>
  )
}
