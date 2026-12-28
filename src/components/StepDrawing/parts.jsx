import styles from './StepDrawing.module.css'

// Small drawings that the scenes are built from. x and y place the part,
// and `r` turns it in degrees.
const place = (x, y, r = 0, flip = false) =>
  `translate(${x} ${y}) rotate(${r})${flip ? ' scale(-1 1)' : ''}`

export function Floor() {
  return <path d="M20 214h440" />
}

// Work glove. The fingertip is at x, y and the arm goes to the right (to the left with flip)
export function Glove({ x, y, r, flip }) {
  return (
    <g transform={place(x, y, r, flip)}>
      <rect className={styles.ink} x="104" y="-10" width="62" height="42" rx="4" />
      <rect className={styles.yellow} x="42" y="-13" width="50" height="50" rx="14" />
      <rect className={styles.yellow} x="32" y="24" width="32" height="13" rx="6.5" />
      <rect className={styles.yellow} x="26" y="12" width="36" height="14" rx="7" />
      <rect className={styles.yellow} x="0" y="-8" width="60" height="15" rx="7.5" />
      <path className={styles.yellow} d="M60-11C52-14 46-22 40-26c-7-4-14 3-9 9l17 14" />
      <rect className={styles.yellow} x="88" y="-16" width="18" height="54" rx="4" />
    </g>
  )
}

export function Drop({ x, y }) {
  return (
    <path
      className={styles.paper}
      transform={place(x, y)}
      d="M0-10C5-3 7 1 7 4A7 7 0 0 1-7 4C-7 1-5-3 0-10z"
    />
  )
}

export function Arrow({ x, y, r, length = 40 }) {
  return <path transform={place(x, y, r)} d={`M0 0h${length}m-10-9l10 9-10 9`} />
}

export function TurnArrow({ x, y, r }) {
  return <path transform={place(x, y, r)} d="M-26 8A28 28 0 1 1 20 19m2-13l-2 13-13-3" />
}

export function Check({ x, y }) {
  return (
    <g transform={place(x, y)}>
      <circle className={styles.yellow} r="22" />
      <path d="M-10 1l7 7 13-15" />
    </g>
  )
}

export function Cross({ x, y }) {
  return (
    <g transform={place(x, y)}>
      <circle className={styles.paper} r="18" />
      <path d="M-7-7l14 14M7-7l-14 14" />
    </g>
  )
}

export function Hose({ d }) {
  return (
    <>
      <path className={styles.hose} d={d} />
      <path className={styles.hoseInside} d={d} />
    </>
  )
}

export function Bucket({ x, y }) {
  return (
    <g transform={place(x, y)}>
      <path d="M-34 0C-30-34 30-34 34 0" />
      <path className={styles.paper} d="M-38 0h76l-9 62h-58z" />
      <path d="M-35 18h70" />
    </g>
  )
}

export function Flashlight({ x, y, r }) {
  return (
    <g transform={place(x, y, r)}>
      <path className={styles.beam} d="M0-14L-120-52V52L0 14z" />
      <path className={styles.ink} d="M0-16l20 7h50V9H20L0 16z" />
    </g>
  )
}

// Water tap on a pipe. The water comes out at x, y
export function Tap({ x, y }) {
  return (
    <g transform={place(x, y)}>
      <path className={styles.paper} d="M-10 0v-16c0-14 8-22 22-22h48v20H16c-4 0-6 2-6 6V0z" />
      <path className={styles.shade} d="M60-46h14v36H60z" />
      <path d="M26-38v-12" />
      <path className={styles.yellow} d="M8-60h36v10H8z" />
    </g>
  )
}

export function Cloth({ x, y, r }) {
  return (
    <g transform={place(x, y, r)}>
      <path className={styles.paper} d="M-34-14c14-10 22 4 36-4s24-2 30 6l-4 30c-12 8-20-2-32 4s-22 2-30-6z" />
      <path d="M-18-4l8 16M4-6l4 18" />
    </g>
  )
}

export function Screwdriver({ x, y, r }) {
  return (
    <g transform={place(x, y, r)}>
      <path className={styles.paper} d="M0-3h52v6H0z" />
      <rect className={styles.yellow} x="52" y="-10" width="52" height="20" rx="8" />
      <path d="M64-3h28M64 4h28" />
    </g>
  )
}

export function SpiritLevel({ x, y }) {
  return (
    <g transform={place(x, y)}>
      <rect className={styles.yellow} x="-56" y="-20" width="112" height="20" rx="3" />
      <rect className={styles.paper} x="-18" y="-16" width="36" height="12" rx="6" />
      <circle className={styles.ink} cy="-10" r="3" />
      <path d="M-8-16v12M8-16v12" />
    </g>
  )
}

// A machine from the front. `drum` makes it a washer
export function Machine({ x, drum = false }) {
  return (
    <g transform={place(x, 0)}>
      <path className={styles.ink} d="M12 206h14v8H12zM104 206h14v8h-14z" />
      <rect className={styles.paper} y="42" width="130" height="164" rx="6" />
      <path d="M0 72h130M12 57h30" />
      <circle className={styles.ink} cx="112" cy="57" r="5" />
      {drum ? (
        <>
          <circle className={styles.shade} cx="65" cy="128" r="44" />
          <circle className={styles.ink} cx="65" cy="128" r="31" />
          <path d="M12 186h34" />
        </>
      ) : (
        <path d="M40 88h50M0 188h130" />
      )}
    </g>
  )
}

export function Fridge({ x }) {
  return (
    <g transform={place(x, 0)}>
      <path className={styles.ink} d="M10 206h14v8H10zM86 206h14v8H86z" />
      <rect className={styles.paper} y="18" width="110" height="188" rx="6" />
      <path d="M0 82h110M16 50v20M16 94v36" />
    </g>
  )
}

// Fridge with the door open to the right
export function OpenFridge({ x, children }) {
  return (
    <g transform={place(x, 0)}>
      <path className={styles.ink} d="M10 206h14v8H10zM96 206h14v8H96z" />
      <rect className={styles.paper} y="18" width="120" height="188" rx="6" />
      <rect className={styles.shade} x="10" y="28" width="100" height="168" />
      <path className={styles.paper} d="M120 18l58 16v188l-58-16z" />
      <path d="M132 62l36 8v24l-36-8zM132 122l36 8v24l-36-8z" />
      {children}
    </g>
  )
}

export function AirConditioner({ x, y }) {
  return (
    <g transform={place(x, y)}>
      <rect className={styles.paper} width="250" height="78" rx="12" />
      <path d="M0 50h250M20 64h210" />
      <circle className={styles.yellow} cx="228" cy="36" r="4" />
    </g>
  )
}

// Air conditioner filter: a frame with a net
export function AirFilter({ x, y, r }) {
  return (
    <g transform={place(x, y, r)}>
      <rect className={styles.paper} width="120" height="66" rx="5" />
      <path d="M24 0v66M48 0v66M72 0v66M96 0v66M0 22h120M0 44h120" />
    </g>
  )
}

// Dishwasher filter: a net cylinder with a handle
export function DishFilter({ x, y, r }) {
  return (
    <g transform={place(x, y, r)}>
      <path className={styles.paper} d="M-28 0h56v62h-56z" />
      <path d="M-14 0v62M0 0v62M14 0v62M-28 20h56M-28 41h56" />
      <rect className={styles.ink} x="-38" y="-10" width="76" height="11" rx="3" />
      <path d="M-14-10v-10h28v10" />
    </g>
  )
}

// Spray arm of a dishwasher, seen from the side
export function SprayArm({ x, y, r }) {
  return (
    <g transform={place(x, y, r)}>
      <rect className={styles.paper} x="-100" y="-11" width="200" height="22" rx="11" />
      <circle className={styles.shade} r="17" />
      <circle className={styles.ink} cx="-78" r="4" />
      <circle className={styles.ink} cx="-54" r="4" />
      <circle className={styles.ink} cx="-32" r="4" />
      <circle className={styles.ink} cx="32" r="4" />
      <circle className={styles.ink} cx="54" r="4" />
      <circle className={styles.ink} cx="78" r="4" />
    </g>
  )
}
