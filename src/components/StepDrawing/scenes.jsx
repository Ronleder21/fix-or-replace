import {
  AirConditioner, AirFilter, Arrow, Bucket, Check, Cloth, Cross, DishFilter, Drop, Flashlight,
  Floor, Fridge, Glove, Hose, Machine, OpenFridge, Screwdriver, SpiritLevel, SprayArm, Tap, TurnArrow,
} from './parts.jsx'
import styles from './StepDrawing.module.css'

const socketAndPlug = (
  <>
    <rect className={styles.paper} x="70" y="70" width="90" height="90" rx="10" />
    <circle className={styles.shade} cx="115" cy="115" r="30" />
    <circle className={styles.ink} cx="103" cy="115" r="4" />
    <circle className={styles.ink} cx="127" cy="115" r="4" />
    <path d="M250 128c30 0 24 82 70 82h140" />
    <path className={styles.ink} d="M212 104h38c8 0 12 6 12 12s-4 12-12 12h-38z" />
    <path d="M212 110h-16M212 122h-16" />
    <Arrow x={172} y={178} length={56} />
    <Glove x={226} y={92} r={-8} />
  </>
)

const washerFlap = (
  <>
    <Floor />
    <Machine x={60} drum />
    <circle className={styles.ink} cx="90" cy="186" r="9" />
  </>
)

const latch = (
  <>
    <path className={styles.paper} d="M60 24h150v192H60z" />
    <rect className={styles.shade} x="140" y="66" width="54" height="108" rx="6" />
    <rect className={styles.ink} x="156" y="100" width="22" height="40" rx="3" />
    <circle className={styles.paper} cx="167" cy="82" r="8" />
    <path d="M162 82h10" />
    <circle className={styles.paper} cx="167" cy="158" r="8" />
    <path d="M162 158h10" />
  </>
)

// One drawing for each kind of step; some are used in a few guides
export const scenes = {
  // Any appliance
  unplug: socketAndPlug,
  breaker: (
    <>
      <rect className={styles.paper} x="90" y="26" width="220" height="188" rx="8" />
      <path d="M90 58h220M110 42h60" />
      {[0, 1, 2, 3].map((index) => (
        <g key={index} transform={`translate(${112 + index * 46} 80)`}>
          <rect className={styles.shade} width="34" height="96" rx="4" />
          <rect className={index === 3 ? styles.yellow : styles.ink} x="8" y={index === 3 ? 54 : 14} width="18" height="28" rx="3" />
        </g>
      ))}
      <Arrow x={330} y={74} r={90} length={44} />
      <Glove x={272} y={148} r={8} />
    </>
  ),
  runMachine: (
    <>
      <Floor />
      <Machine x={170} />
      <path d="M148 100c-10 14-10 34 0 48M132 90c-16 20-16 48 0 68M322 100c10 14 10 34 0 48M338 90c16 20 16 48 0 68" />
      <Check x={300} y={52} />
    </>
  ),
  level: (
    <>
      <Floor />
      <Machine x={120} drum />
      <SpiritLevel x={185} y={42} />
      <TurnArrow x={92} y={180} />
      <Glove x={246} y={200} r={-14} />
    </>
  ),
  wipeSeal: (
    <>
      <rect className={styles.paper} x="70" y="24" width="210" height="192" rx="26" />
      <rect className={styles.ink} x="86" y="40" width="178" height="160" rx="20" />
      <rect className={styles.shade} x="102" y="56" width="146" height="128" rx="12" />
      <Cloth x={252} y={112} r={80} />
      <Glove x={246} y={102} r={6} />
      <path d="M306 60v-24m-9 9l9-9 9 9M306 172v24m-9-9l9 9 9-9" />
    </>
  ),

  // Water: hoses, taps and leaks
  findLeak: (
    <>
      <Floor />
      <Machine x={50} />
      <Hose d="M180 104h34c26 0 26 90 60 90h30" />
      <path className={styles.paper} d="M196 214c4-10 40-12 60-10s32 4 34 10z" />
      <Drop x={222} y={166} />
      <Drop x={240} y={188} />
      <Flashlight x={306} y={126} r={-14} />
      <Glove x={326} y={110} r={-6} />
    </>
  ),
  tightenHose: (
    <>
      <Hose d="M30 120h150" />
      <Hose d="M290 120h160" />
      <path className={styles.paper} d="M176 90h118v60H176z" />
      <path d="M196 90v60M216 90v60M236 90v60M256 90v60M276 90v60" />
      <path className={styles.yellow} d="M214 60c-12 0-22 10-22 24h16V76h54v8h16c0-14-10-24-22-24l-8-2V12h-26v46z" />
      <path d="M318 74c18 26 18 66 0 92m-2-14l2 14 13-5" />
      <Glove x={240} y={34} r={-6} />
    </>
  ),
  closeTapAndHose: (
    <>
      <Tap x={190} y={92} />
      <path className={styles.ink} d="M176 92h28v20h-28z" />
      <Hose d="M190 150c0 30-60 10-60 44" />
      <path className={styles.yellow} d="M174 130h32v22h-32z" />
      <Arrow x={156} y={92} r={90} length={36} />
      <Bucket x={130} y={170} />
      <Glove x={208} y={140} r={-6} />
    </>
  ),
  inletFilter: (
    <>
      <circle className={styles.paper} cx="170" cy="120" r="76" />
      <circle className={styles.shade} cx="170" cy="120" r="58" />
      <path d="M126 82h88M113 108h114M113 134h114M126 160h88M132 76v88M158 63v114M184 63v114M210 78v84" />
      <path className={styles.paper} d="M206 84h30v18h-30z" />
      <path d="M212 102v14M221 102v14M230 102v14" />
      <path className={styles.yellow} d="M236 86h150c10 0 10 14 0 14H236z" />
      <Drop x={150} y={210} />
      <Drop x={188} y={214} />
      <Glove x={300} y={90} r={14} />
    </>
  ),
  flowTest: (
    <>
      <Floor />
      <Tap x={110} y={70} />
      <Hose d="M110 74c0 60 60 20 100 34 20 7 24 14 24 26" />
      <path d="M228 146v22M240 146v22" />
      <Bucket x={234} y={152} />
      <Glove x={246} y={112} r={-8} />
    </>
  ),
  hoseConnected: (
    <>
      <Floor />
      <Machine x={260} />
      <Tap x={90} y={84} />
      <Hose d="M90 98c0 90 60 100 100 60 24-24 40-50 66-50" />
      <path className={styles.yellow} d="M76 84h28v18H76zM244 98h16v22h-16z" />
      <Check x={212} y={40} />
    </>
  ),

  // Dishwasher
  sponge: (
    <>
      <path className={styles.paper} d="M50 50h260v156H50z" />
      <path className={styles.shade} d="M50 156c26-12 40 10 66 0s40 10 66 0 40 10 66 0 40 8 62 0v50H50z" />
      <rect className={styles.yellow} x="150" y="126" width="84" height="40" rx="8" />
      <path d="M168 140h.1M190 150h.1M212 138h.1" />
      <Drop x={116} y={120} />
      <Glove x={208} y={112} r={-10} />
    </>
  ),
  washDishFilter: (
    <>
      <Tap x={150} y={74} />
      <path d="M144 80v22M156 80v22" />
      <DishFilter x={150} y={126} />
      <Drop x={106} y={186} />
      <Drop x={150} y={214} />
      <Drop x={196} y={200} />
      <Glove x={186} y={128} r={4} />
    </>
  ),
  pumpHole: (
    <>
      <ellipse className={styles.paper} cx="150" cy="150" rx="122" ry="58" />
      <ellipse className={styles.ink} cx="150" cy="150" rx="52" ry="24" />
      <Flashlight x={196} y={52} r={-52} />
      <path className={styles.paper} d="M190 126l22-26 12 24-18 12z" />
      <path className={styles.paper} d="M84 122l16-10 6 16z" />
      <Glove x={218} y={124} r={6} />
    </>
  ),
  sinkHose: (
    <>
      <Floor />
      <Machine x={40} />
      <path className={styles.paper} d="M250 30h180v16H250zM290 46h100v34H290z" />
      <Hose d="M340 84v50c0 24 30 24 30 0v-10h50" />
      <Hose d="M170 180h40c40 0 20-70 60-70h62" />
      <Check x={300} y={180} />
    </>
  ),
  turnSprayArm: (
    <>
      <path d="M70 40h230M90 40v44M130 40v44M170 40v44M210 40v44M250 40v44M280 40v44M70 84h230" />
      <ellipse className={styles.paper} cx="112" cy="50" rx="10" ry="30" />
      <ellipse className={styles.paper} cx="152" cy="50" rx="10" ry="30" />
      <ellipse className={styles.paper} cx="192" cy="50" rx="10" ry="30" />
      <SprayArm x={185} y={150} />
      <path className={styles.shade} d="M172 168h26v40h-26z" />
      <path d="M96 176c20 16 44 20 62 20m-12-9l12 9-12 8" />
      <Glove x={278} y={146} r={-4} />
    </>
  ),
  removeSprayArm: (
    <>
      <path className={styles.paper} d="M40 188h300v24H40z" />
      <path className={styles.shade} d="M172 156h26v32h-26z" />
      <SprayArm x={185} y={84} r={-6} />
      <Arrow x={185} y={62} r={-90} length={40} />
      <Glove x={272} y={76} r={-4} />
    </>
  ),
  cleanSprayArm: (
    <>
      <rect className={styles.paper} x="30" y="100" width="300" height="66" rx="33" />
      <circle className={styles.ink} cx="80" cy="133" r="12" />
      <circle className={styles.ink} cx="140" cy="133" r="12" />
      <circle className={styles.ink} cx="200" cy="133" r="12" />
      <circle className={styles.ink} cx="260" cy="133" r="12" />
      <path className={styles.yellow} d="M200 134l66-84 6 5z" />
      <path d="M176 104l-8-12M190 98l-2-14M178 176l-8 10M204 178v14" />
      <Glove x={256} y={56} r={6} />
    </>
  ),

  // Air conditioner
  openAirConditioner: (
    <>
      <AirConditioner x={40} y={60} />
      <path className={styles.paper} d="M52 62l22-44h206l-2 44z" />
      <AirFilter x={110} y={96} />
      <Arrow x={90} y={130} r={90} length={50} />
      <Glove x={222} y={142} r={4} />
    </>
  ),
  washAirFilter: (
    <>
      <Tap x={150} y={72} />
      <path d="M142 78v20M150 78v26M158 78v20" />
      <AirFilter x={86} y={110} r={6} />
      <Drop x={90} y={204} />
      <Drop x={136} y={212} />
      <Drop x={180} y={216} />
      <Glove x={196} y={152} r={2} />
    </>
  ),
  findHoseEnd: (
    <>
      <Floor />
      <path className={styles.paper} d="M40 20h110v194H40z" />
      <path d="M40 60h110M40 100h110M40 140h110M40 180h110M90 20v40M66 60v40M114 60v40M90 100v40M66 140v40M114 140v40" />
      <Hose d="M150 50h30c20 0 20 20 20 40v70" />
      <circle cx="200" cy="160" r="38" />
      <path className={styles.hose} d="M230 188l30 24" />
      <Arrow x={300} y={160} r={180} length={46} />
    </>
  ),
  cleanHoseEnd: (
    <>
      <Floor />
      <Hose d="M60 30v40c0 40 30 50 110 50" />
      <path className={styles.yellow} d="M176 118c10-26 34-30 50-24-4 22-24 34-50 24z" />
      <path className={styles.paper} d="M176 124c8 20 28 24 42 18-4-18-22-28-42-18z" />
      <Drop x={170} y={156} />
      <Drop x={178} y={184} />
      <Glove x={220} y={104} r={-6} />
      <Arrow x={250} y={176} length={46} />
    </>
  ),
  runAirConditioner: (
    <>
      <AirConditioner x={115} y={34} />
      <path d="M160 130c-10 14 10 24 0 40s8 22 0 34M240 130c-10 14 10 24 0 40s8 22 0 34M320 130c-10 14 10 24 0 40s8 22 0 34" />
      <Check x={365} y={38} />
    </>
  ),
  wipeAirConditioner: (
    <>
      <AirConditioner x={30} y={50} />
      <path d="M50 112h210M50 104h210" />
      <Cloth x={196} y={116} r={0} />
      <Glove x={210} y={104} r={12} />
      <path d="M70 160c-8 10 8 18 0 30M110 160c-8 10 8 18 0 30M150 160c-8 10 8 18 0 30" />
    </>
  ),
  closeAirConditioner: (
    <>
      <AirConditioner x={115} y={96} />
      <Glove x={300} y={88} r={-16} />
      <Glove x={180} y={88} r={16} flip />
      <path d="M200 206v-18m-7 7l7-7 7 7M280 206v-18m-7 7l7-7 7 7M240 206v-18m-7 7l7-7 7 7" />
    </>
  ),
  cleanVent: (
    <>
      <rect className={styles.paper} x="40" y="40" width="260" height="150" rx="14" />
      <path className={styles.ink} d="M60 62h220v16H60zM60 96h220v16H60zM60 130h220v16H60zM60 164h220v10H60z" />
      <path className={styles.yellow} d="M196 116c4-16 20-24 34-20-2 16-16 26-34 20z" />
      <Glove x={226} y={104} r={2} />
      <Cross x={72} y={196} />
      <circle cx="116" cy="204" r="4" />
      <path d="M116 200c-4-18 14-18 10-4M120 206c18-2 16 16 4 10M112 206c-14 12-24-4-8-8" />
    </>
  ),

  // Fridge and freezer
  fridgeDrainHole: (
    <>
      <Floor />
      <OpenFridge x={90}>
        <path d="M10 74h100M10 118h100" />
        <circle className={styles.ink} cx="60" cy="176" r="6" />
        <circle className={styles.yellow} cx="60" cy="176" r="3" />
        <circle cx="60" cy="176" r="18" />
      </OpenFridge>
      <Glove x={172} y={172} r={-4} />
    </>
  ),
  flushDrain: (
    <>
      <path className={styles.paper} d="M40 150h260v60H40z" />
      <path className={styles.ink} d="M118 150h44v60h-44z" />
      <Drop x={140} y={132} />
      <Drop x={140} y={178} />
      <g transform="rotate(-50 140 112)">
        <path d="M140 112h26" />
        <rect className={styles.paper} x="166" y="98" width="84" height="28" rx="4" />
        <path className={styles.yellow} d="M166 98h44v28h-44z" />
        <path d="M250 112h30M280 98v28" />
      </g>
      <Glove x={206} y={62} r={10} />
    </>
  ),
  fridgeDone: (
    <>
      <Floor />
      <Fridge x={150} />
      <Check x={262} y={36} />
      <circle className={styles.paper} cx="330" cy="140" r="38" />
      <path d="M330 116v24l16 10M330 106v4M364 140h-4M330 174v-4M296 140h4" />
    </>
  ),
  defrost: (
    <>
      <Floor />
      <OpenFridge x={80}>
        <path className={styles.paper} d="M10 28h100v22l-10 18-8-14-10 24-12-26-12 18-12-20-10 26-12-24-14 8z" />
        <Drop x={34} y={108} />
        <Drop x={66} y={122} />
        <Drop x={90} y={104} />
        <path d="M10 156h100" />
      </OpenFridge>
      <path className={styles.yellow} d="M66 214c4-12 120-12 160 0z" />
      <path className={styles.paper} d="M330 84h62c0 18-20 26-62 26z" />
      <path className={styles.ink} d="M392 84h46v14h-46z" />
      <Cross x={384} y={148} />
    </>
  ),
  levelFridge: (
    <>
      <Floor />
      <g transform="translate(70 26) scale(0.88)">
        <Fridge x={90} />
        <SpiritLevel x={145} y={18} />
      </g>
      <TurnArrow x={122} y={180} />
      <Glove x={242} y={200} r={-14} />
    </>
  ),
  vacuumBack: (
    <>
      <Floor />
      <rect className={styles.paper} x="70" y="18" width="150" height="190" rx="6" />
      <path d="M90 40h110v18H90v18h110v18H90v18h110v18H90" />
      <path className={styles.ink} d="M96 152h98v40H96z" />
      <path className={styles.yellow} d="M206 78l20-18v72l-20-18z" />
      <Hose d="M232 96h60c50 0 30 100 80 100h70" />
      <Glove x={262} y={78} r={-10} />
    </>
  ),
  paperTest: (
    <>
      <Floor />
      <Fridge x={90} />
      <path className={styles.paper} d="M196 112h76v44h-76z" />
      <path d="M210 126h48M210 140h34" />
      <Arrow x={214} y={180} length={50} />
      <Glove x={262} y={122} r={0} />
    </>
  ),
  fridgeSound: (
    <>
      <Floor />
      <Fridge x={150} />
      <path d="M278 90c10 14 10 34 0 48M296 78c16 22 16 50 0 72M314 66c22 28 22 68 0 96" />
      <Check x={370} y={114} />
    </>
  ),

  // Doors
  doorBlocked: (
    <>
      <Floor />
      <Machine x={50} />
      <path className={styles.ink} d="M62 84h106v96H62z" />
      <path className={styles.paper} d="M180 72l64 20v132l-64-20z" />
      <path className={styles.yellow} d="M150 120h30v34c0 10 24 6 24 20s-54 14-54-8z" />
      <path d="M150 130h30" />
      <Glove x={194} y={128} r={0} />
    </>
  ),
  tightenLatch: (
    <>
      {latch}
      <Screwdriver x={176} y={80} r={-8} />
      <TurnArrow x={236} y={150} r={0} />
      <Glove x={256} y={56} r={6} />
    </>
  ),
  closeDoor: (
    <>
      <Floor />
      <Machine x={80} />
      <path className={styles.paper} d="M210 72l34 10v132l-34-10z" />
      <path d="M192 44l8-16M212 48l18-12M218 62l20-2" />
      <Arrow x={300} y={190} r={180} length={42} />
      <Glove x={246} y={132} r={0} />
    </>
  ),

  // Washer and dryer
  washerFlap: (
    <>
      {washerFlap}
      <path className={styles.yellow} d="M72 198h44v14H72z" />
      <Screwdriver x={112} y={190} r={-16} />
      <Glove x={186} y={150} r={8} />
    </>
  ),
  washerBowl: (
    <>
      {washerFlap}
      <Hose d="M94 186h100c16 0 20 6 20 12" />
      <path className={styles.yellow} d="M170 206h100c-4 20-20 26-50 26s-46-6-50-26z" />
      <Drop x={214} y={218} />
      <Glove x={210} y={176} r={-10} />
    </>
  ),
  washerFilter: (
    <>
      <path className={styles.paper} d="M40 24h260v190H40z" />
      <rect className={styles.shade} x="70" y="60" width="200" height="118" rx="8" />
      <circle className={styles.ink} cx="160" cy="118" r="42" />
      <rect className={styles.paper} x="124" y="108" width="72" height="20" rx="8" />
      <path d="M106 92a62 62 0 0 1 84-28m-104 22l20 6 4-20" />
      <Drop x={140} y={186} />
      <Drop x={176} y={196} />
      <Glove x={192} y={114} r={4} />
    </>
  ),
  cleanWasherFilter: (
    <>
      <circle className={styles.ink} cx="98" cy="110" r="34" />
      <rect className={styles.paper} x="72" y="102" width="52" height="16" rx="7" />
      <path className={styles.paper} d="M130 84h96v52h-96z" />
      <path d="M154 84v52M178 84v52M202 84v52M130 110h96" />
      <path d="M150 74c-10-16 12-24 20-12s24-10 26 6-20 18-28 8-14 12-18-2z" />
      <circle className={styles.yellow} cx="150" cy="186" r="13" />
      <path d="M150 180v12" />
      <circle className={styles.yellow} cx="194" cy="198" r="10" />
      <Glove x={218} y={96} r={-6} />
    </>
  ),
  washerClosed: (
    <>
      <Floor />
      <Machine x={90} drum />
      <path className={styles.yellow} d="M98 178h50v22H98z" />
      <Glove x={146} y={190} r={-8} />
      <Check x={214} y={48} />
    </>
  ),
  washerRelease: (
    <>
      {washerFlap}
      <path className={styles.yellow} d="M102 178h40v16h-40z" />
      <Arrow x={150} y={224} length={50} />
      <Glove x={138} y={184} r={-6} />
      <path d="M150 88l16-10M158 108l20-4" />
    </>
  ),
  washerDoor: (
    <>
      <Floor />
      <Machine x={60} drum />
      <circle className={styles.paper} cx="232" cy="128" r="42" />
      <circle className={styles.shade} cx="232" cy="128" r="30" />
      <path d="M169 112h21M169 144h21" />
      <path d="M170 50c20-16 50-16 68 4m2-15l-2 15-15-1" />
      <Glove x={262} y={124} r={-4} />
    </>
  ),
  turnDrum: (
    <>
      <circle className={styles.paper} cx="160" cy="120" r="100" />
      <circle className={styles.ink} cx="160" cy="120" r="80" />
      <circle className={styles.shade} cx="160" cy="120" r="66" />
      <path d="M160 54v132M103 87l114 66M103 153l114-66" />
      <circle className={styles.yellow} cx="136" cy="164" r="12" />
      <path d="M288 62c16 32 16 80 0 112m-1-15l1 15 14-6" />
      <Glove x={214} y={112} r={0} />
    </>
  ),
  belt: (
    <>
      <rect className={styles.paper} x="70" y="16" width="230" height="208" rx="8" />
      <path className={styles.yellow} d="M170 34a62 62 0 0 1 60 74l12 72a16 16 0 0 1-26 14l-86-46A62 62 0 0 1 170 34z" />
      <circle className={styles.shade} cx="170" cy="96" r="52" />
      <circle className={styles.ink} cx="170" cy="96" r="10" />
      <path d="M170 44v42M170 106v42M118 96h42M180 96h42" />
      <circle className={styles.ink} cx="226" cy="180" r="10" />
      <Glove x={240} y={134} r={-6} />
    </>
  ),
  runWasher: (
    <>
      <Floor />
      <Machine x={170} drum />
      <path d="M210 128c10-10 18 8 28-2s16 6 22 0" />
      <path d="M148 100c-10 14-10 34 0 48M132 90c-16 20-16 48 0 68M322 100c10 14 10 34 0 48M338 90c16 20 16 48 0 68" />
      <Check x={300} y={48} />
    </>
  ),

  // General drawings, for a step that nothing else fits
  inspectMachine: (
    <>
      <Floor />
      <Machine x={80} />
      <Flashlight x={270} y={112} r={-6} />
      <Glove x={292} y={102} r={-4} />
    </>
  ),
  inspectWasher: (
    <>
      <Floor />
      <Machine x={80} drum />
      <Flashlight x={270} y={112} r={-6} />
      <Glove x={292} y={102} r={-4} />
    </>
  ),
  inspectFridge: (
    <>
      <Floor />
      <Fridge x={90} />
      <Flashlight x={270} y={112} r={-6} />
      <Glove x={292} y={102} r={-4} />
    </>
  ),
  inspectAirConditioner: (
    <>
      <AirConditioner x={40} y={36} />
      <Flashlight x={286} y={160} r={28} />
      <Glove x={304} y={162} r={14} />
    </>
  ),
}
