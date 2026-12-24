import styles from './HowItWorksSection.module.css'

// Desktop drawing behind the steps: the yellow band and three connected frames.
// Read right to left: step 01 is the frame on the right.
export default function ProcessLines() {
  return (
    <svg className={styles.lines} viewBox="0 0 1280 340" preserveAspectRatio="none" aria-hidden="true">
      <polygon className={styles.band} points="56,129 1240,129 1224,181 40,181" />

      {/* 01, with an arrow to 02 */}
      <path d="M840 100V24q0-4 4-4h332q4 0 4 4v292q0 4-4 4H844q-4 0-4-4V155h-38" />
      <path d="M812 146l-12 9 12 9" />
      <circle cx="840" cy="100" r="4.5" />

      {/* 02, with an arrow to 03 */}
      <path d="M470 100V24q0-4 4-4h332q4 0 4 4v96" />
      <path d="M810 190v126q0 4-4 4H474q-4 0-4-4V155h-38" />
      <path d="M442 146l-12 9 12 9" />
      <circle cx="470" cy="100" r="4.5" />

      {/* 03 */}
      <path d="M100 212v104q0 4 4 4h332q4 0 4-4V190" />
      <path d="M440 120V24q0-4-4-4H104q-4 0-4 4v96" />
      <circle cx="100" cy="212" r="4.5" />
      <circle cx="100" cy="120" r="4.5" />
    </svg>
  )
}
