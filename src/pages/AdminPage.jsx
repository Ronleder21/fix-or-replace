import { useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import AdminLogin from '../components/AdminLogin/AdminLogin.jsx'
import AdminSidebar from '../components/AdminSidebar/AdminSidebar.jsx'
import DataTable from '../components/DataTable/DataTable.jsx'
import LeadsSection from '../components/LeadsSection/LeadsSection.jsx'
import SectionLabel from '../components/SectionLabel/SectionLabel.jsx'
import UsersSection from '../components/UsersSection/UsersSection.jsx'
import { isAdminLoggedIn, logOutAdmin } from '../data/accounts.js'
import { adminSections } from '../data/adminSections.js'
import styles from './AdminPage.module.css'

// Sections with a component of their own. The others are a simple table.
const sectionComponents = { requests: LeadsSection, users: UsersSection }

export default function AdminPage() {
  const { sectionId } = useParams()
  const [isAdmin, setIsAdmin] = useState(isAdminLoggedIn)

  if (!isAdmin) return <AdminLogin onLogIn={() => setIsAdmin(true)} />

  const section = adminSections.find((item) => item.id === sectionId)
  if (!section) return <Navigate to="/admin/requests" replace />

  const Section = sectionComponents[section.id]

  function handleLogOut() {
    logOutAdmin()
    setIsAdmin(false)
  }

  return (
    <div className={styles.grid}>
      <AdminSidebar sections={adminSections} onLogOut={handleLogOut} />
      <section className={styles.main}>
        <SectionLabel number="11" line>
          ניהול
        </SectionLabel>
        <h1 className={styles.title}>{section.title ?? section.name}</h1>
        {Section ? <Section /> : <DataTable columns={section.columns} rows={section.rows} />}
      </section>
    </div>
  )
}
