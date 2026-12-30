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
  warning: <path d="M12 3 2 21h20L12 3zM12 10v5M12 18h.01" />,
  document: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6M9 15h6M9 11h3" />
    </>
  ),
  chevronDown: <path d="M6 9l6 6 6-6" />,
  // Symptoms
  noPower: <path d="M12 22v-5M9 8V2M15 8V2M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" />,
  noise: <path d="M2 12h2M6 8v8M10 4v16M14 7v10M18 9v6M22 12h-2" />,
  leak: <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />,
  noDrain: <path d="M4 10h12a4 4 0 0 1 4 4v6M4 14h10a2 2 0 0 1 2 2v4M8 6l4-4 4 4" />,
  errorCode: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M14 9h-4v6h4M10 12h3" />
    </>
  ),
  burning: <path d="M8 18c0-2 2-3 2-5s-2-3-2-5M12 18c0-2 2-3 2-5s-2-3-2-5M16 18c0-2 2-3 2-5s-2-3-2-5" />,
  drumStuck: (
    <>
      <circle cx="12" cy="12" r="9" />
      <rect x="9" y="9" width="6" height="6" />
    </>
  ),
  doorLocked: (
    <>
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </>
  ),
  vibration: (
    <>
      <rect x="7" y="5" width="10" height="14" rx="1" />
      <path d="M3 8l2 2-2 2 2 2-2 2M21 8l-2 2 2 2-2 2 2 2" />
    </>
  ),
  noHeat: (
    <>
      <path d="M10 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
      <path d="M18 7v10M15 14l3 3 3-3" />
    </>
  ),
  overheat: (
    <>
      <path d="M10 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
      <path d="M18 17V7M15 10l3-3 3 3" />
    </>
  ),
  tripsPower: <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />,
  noCooling: (
    <>
      <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14" />
      <path d="M2 2l20 20" />
    </>
  ),
  ice: <path d="M12 2v20M2 12h20M20 16l-4-4 4-4M4 8l4 4-4 4M16 4l-4 4-4-4M8 20l4-4 4 4" />,
  noFill: <path d="M4 10V6h9a4 4 0 0 1 4 4v2M8 6V3M6 3h4M14 15l6 6M20 15l-6 6" />,
  notCleaning: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <path d="M11 11h.01M13.5 12.5h.01M11.5 14h.01" />
    </>
  ),
  plateStuck: (
    <>
      <ellipse cx="12" cy="9" rx="9" ry="4" />
      <path d="M12 13v3M9 17l6 5M15 17l-6 5" />
    </>
  ),
  doorOpen: <path d="M4 21V3h9v18M2 21h20M13 3l6 3v13l-6 2M16 11v2" />,
  weakAir: <path d="M3 8h9a2.5 2.5 0 1 0-2.5-2.5M3 12h5M11 12h3M17 12h2M3 16h7a2.5 2.5 0 1 1-2.5 2.5" />,
  badSmell: <path d="M4 20h16M7 16c-2-2 2-4 0-6s2-4 0-6M12 16c-2-2 2-4 0-6s2-4 0-6M17 16c-2-2 2-4 0-6s2-4 0-6" />,
  blinking: (
    <>
      <path d="M9 18h6M10 22h4M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
      <path d="M2 8h2M20 8h2M12 1v1" />
    </>
  ),
  stopsMidway: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M10 9v6M14 9v6" />
    </>
  ),

  // Interface and process
  link: (
    <>
      <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7" />
      <path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" />
    </>
  ),
  chat: <path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.7A8.5 8.5 0 1 1 21 11.5z" />,
  download: <path d="M12 3v12M7 10l5 5 5-5M4 20h16" />,
  eye: (
    <>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  eyeOff: (
    <>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
      <path d="M4 20 20 4" />
    </>
  ),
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
