import styles from './IdentifiersSection.module.css'

const barcode = [34, 40, 45, 52, 56, 63, 69, 74, 81, 86, 93]
const marks = [
  { number: '01', x: 176, y: 59, name: 'Model' },
  { number: '02', x: 176, y: 88, name: 'Serial / FD' },
  { number: '03', x: 114, y: 144, name: 'EAN' },
]

// Where to look on the model sticker
export default function StickerDrawing() {
  return (
    <figure className={styles.sticker}>
      <svg viewBox="16 12 188 178" role="img" aria-label="מדבקת דגם: הדגם למעלה, המספר הסידורי מתחתיו והברקוד למטה">
        <rect x="20" y="16" width="180" height="170" rx="4" />
        <rect className={styles.highlight} x="32" y="48" width="116" height="22" rx="2" />
        <path d="M34 36h76M38 59h94M34 88h106M34 102h78" />
        <path d={barcode.map((x) => `M${x} 126v36`).join('')} />
        <path d="M142 124h40v40h-40zM148 130h10v10h-10zM166 130h10v10h-10zM148 148h10v10h-10z" />
        {marks.map((mark) => (
          <g key={mark.number} className={styles.mark}>
            <circle cx={mark.x} cy={mark.y} r="10" />
            <text x={mark.x} y={mark.y + 4} textAnchor="middle" fontSize="11">
              {mark.number}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className={styles.legend} dir="ltr">
        {marks.map((mark) => (
          <span key={mark.number}>
            {mark.number} {mark.name}
          </span>
        ))}
      </figcaption>
    </figure>
  )
}
