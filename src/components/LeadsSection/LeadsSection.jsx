import { useState } from 'react'
import Button from '../Button/Button.jsx'
import Chip from '../Chip/Chip.jsx'
import FormField from '../FormField/FormField.jsx'
import LeadForm from '../LeadForm/LeadForm.jsx'
import ReadoutStat from '../ReadoutStat/ReadoutStat.jsx'
import RequestsTable from '../RequestsTable/RequestsTable.jsx'
import { addLead, getLeads, leadStatuses, technicians, updateLead } from '../../data/leads.js'
import { cities } from '../../data/technicianRequest.js'
import styles from './LeadsSection.module.css'

const noFilter = { text: '', city: '', status: '' }

// The incoming requests: search, filter, send to a technician and close
export default function LeadsSection() {
  const [leads, setLeads] = useState(getLeads)
  const [filter, setFilter] = useState(noFilter)
  // The open line under a row, as { id, type: 'assign' | 'details' }
  const [open, setOpen] = useState(null)
  const [adding, setAdding] = useState(false)

  const count = (status) => leads.filter((lead) => lead.status === status).length
  const shown = leads.filter(
    (lead) =>
      `${lead.appliance} ${lead.technician}`.toLowerCase().includes(filter.text.trim().toLowerCase()) &&
      (!filter.city || lead.city === filter.city) &&
      (!filter.status || lead.status === filter.status),
  )

  const updateFilter = (changes) => setFilter((previous) => ({ ...previous, ...changes }))

  function change(lead, changes) {
    updateLead(lead, changes)
    setLeads(getLeads())
    setOpen(null)
  }

  function add(lead) {
    addLead(lead)
    setLeads(getLeads())
    setFilter(noFilter)
    setAdding(false)
  }

  function getExtra(lead) {
    const isOpen = (type) => open?.id === lead.id && open.type === type
    const toggle = (type) => setOpen(isOpen(type) ? null : { id: lead.id, type })

    let details
    if (isOpen('assign')) {
      details = (
        <div className={styles.assign} role="group" aria-label="בחירת טכנאי">
          <span>לאיזה טכנאי לשלוח?</span>
          {technicians.map(({ name, city }) => (
            <Chip
              key={name}
              selected={false}
              onClick={() => change(lead, { technician: name, status: 'sent' })}
            >
              {name}, {city}
            </Chip>
          ))}
        </div>
      )
    }
    if (isOpen('details')) {
      details = `זמן נוח: ${lead.time || 'לא צוין'}. מקור: ${lead.source}.`
    }

    return {
      details,
      actions: (
        <div className={styles.actions}>
          {lead.status === 'new' && (
            <Button variant="ghost" size="small" aria-expanded={isOpen('assign')} onClick={() => toggle('assign')}>
              שיבוץ
            </Button>
          )}
          {lead.status === 'sent' && (
            <Button variant="ghost" size="small" onClick={() => change(lead, { status: 'done' })}>
              סיום טיפול
            </Button>
          )}
          <Button variant="ghost" size="small" aria-expanded={isOpen('details')} onClick={() => toggle('details')}>
            פרטים
          </Button>
        </div>
      ),
    }
  }

  return (
    <>
      <div className={styles.stats}>
        <ReadoutStat label="חדשות" value={count('new')} />
        <ReadoutStat label="נשלחו לטכנאי" value={count('sent')} />
        <ReadoutStat label="טופלו" value={count('done')} />
      </div>

      <div className={styles.filters}>
        <FormField
          label="חיפוש"
          placeholder="מכשיר או טכנאי"
          type="search"
          value={filter.text}
          onChange={(text) => updateFilter({ text })}
        />
        <FormField
          label="עיר"
          placeholder="כל הערים"
          options={cities}
          value={filter.city}
          onChange={(city) => updateFilter({ city })}
        />
        <div className={styles.chips} role="group" aria-label="סינון לפי סטטוס">
          <Chip selected={!filter.status} onClick={() => updateFilter({ status: '' })}>
            הכל
          </Chip>
          {Object.entries(leadStatuses).map(([status, name]) => (
            <Chip key={status} selected={filter.status === status} onClick={() => updateFilter({ status })}>
              {name}
            </Chip>
          ))}
        </div>
      </div>

      {shown.length > 0 ? (
        <RequestsTable requests={shown} getExtra={getExtra} />
      ) : (
        <p role="status">אין פניות שמתאימות לסינון.</p>
      )}

      {adding ? (
        <LeadForm onSave={add} onCancel={() => setAdding(false)} />
      ) : (
        <div>
          <Button onClick={() => setAdding(true)}>+ הוספה</Button>
        </div>
      )}
    </>
  )
}
