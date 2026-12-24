import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../Navbar/Navbar.jsx'
import Footer from '../Footer/Footer.jsx'
import styles from './Layout.module.css'

// Navbar and Footer around every regular page
export default function Layout({ user }) {
  const { pathname, hash, key } = useLocation()

  // On navigation, go to the linked section or back to the top
  useEffect(() => {
    const section = hash && document.getElementById(hash.slice(1))
    if (section) section.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash, key])

  return (
    <div className={styles.layout}>
      <Navbar user={user} />
      <main className={styles.main}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
