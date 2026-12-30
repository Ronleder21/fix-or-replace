import DataTable from '../DataTable/DataTable.jsx'
import StatusBadge from '../StatusBadge/StatusBadge.jsx'
import { formatDate } from '../../data/history.js'

const columns = [
  { key: 'date', label: 'תאריך' },
  { key: 'appliance', label: 'מכשיר' },
  { key: 'city', label: 'עיר' },
  { key: 'technician', label: 'טכנאי' },
  { key: 'status', label: 'סטטוס' },
]

// Technician requests, in the personal area and in the admin page.
// `getExtra` adds more to a row: `actions` for the last column, and `details` under it.
export default function RequestsTable({ requests, getExtra }) {
  const rows = requests.map((request) => ({
    id: request.id,
    date: <bdi>{formatDate(request.date)}</bdi>,
    appliance: request.appliance || 'לא צוין',
    city: request.city,
    technician: request.technician || 'ממתין לשיבוץ',
    status: <StatusBadge status={request.status ?? 'new'} />,
    ...getExtra?.(request),
  }))

  return <DataTable columns={getExtra ? [...columns, { key: 'actions', label: 'פעולות' }] : columns} rows={rows} />
}
