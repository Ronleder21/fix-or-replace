import styles from './Icon.module.css'

// Line icons from the design, drawn on a 24x24 grid
const icons = {
  washer: (
    <>
      <rect x="4" y="2" width="16" height="20" rx="2" />
      <circle cx="12" cy="13" r="4.5" />
      <path d="M7 6h2M15 6h2" />
    </>
  ),
  fridge: (
    <>
      <rect x="5" y="2" width="14" height="20" rx="2" />
      <path d="M5 10h14M9 6v2M9 13v4" />
    </>
  ),
  dishwasher: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 8h18M7 5.5h2M11 5.5h2" />
      <path d="M8 13v4M12 12v5M16 13v4" />
    </>
  ),
  airConditioner: (
    <>
      <rect x="2" y="5" width="20" height="8" rx="2" />
      <path d="M6 10h12M7 16c0 1.5-1 2.5-1 3.5M12 16c0 1.5-1 2.5-1 3.5M17 16c0 1.5-1 2.5-1 3.5" />
    </>
  ),
  oven: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <rect x="7" y="10" width="10" height="7" rx="1" />
      <path d="M7 6.5h2M12 6.5h.01M17 6.5h-2" />
    </>
  ),
  dryer: (
    <>
      <rect x="4" y="2" width="16" height="20" rx="2" />
      <circle cx="12" cy="13" r="4.5" />
      <path d="M10.5 11.5c1 1 2 1 3 0M10.5 14.5c1-1 2-1 3 0" />
    </>
  ),
  freezer: <path d="M12 2v20M2 12h20M17 7l-5 5-5-5M7 17l5-5 5 5" />,
  microwave: (
    <>
      <rect x="2" y="6" width="20" height="12" rx="2" />
      <rect x="5" y="9" width="10" height="6" rx="1" />
      <path d="M18 10v4" />
    </>
  ),
  camera: (
    <>
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
      <circle cx="12" cy="13" r="3" />
    </>
  ),
  check: <path d="M20 6 9 17l-5-5" />,
  chevronDown: <path d="M6 9l6 6 6-6" />,
  diagnose: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.35-4.35" />
      <path d="M7.5 11h1.5l1-2 2 4 1-2h1.5" />
    </>
  ),
  scale: (
    <>
      <path d="M12 3v18M5 7h14M8 21h8" />
      <path d="M5 7l-2.5 6a3 3 0 0 0 5 0L5 7z" />
      <path d="M19 7l-2.5 6a3 3 0 0 0 5 0L19 7z" />
    </>
  ),
}

export default function Icon({ name, size = 'md' }) {
  return (
    <svg className={`${styles.icon} ${styles[size]}`} viewBox="0 0 24 24" aria-hidden="true">
      {icons[name]}
    </svg>
  )
}
