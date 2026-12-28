// Chooses a drawing for a guide step that has no `drawing` of its own.
// The first rule whose words appear in the step is used. `types` limits a rule
// to a few appliances. The names are the keys in StepDrawing/scenes.jsx.
const washers = ['washer', 'dryer']
const fridges = ['fridge', 'freezer']
const airConditioners = ['airConditioner']
const dishwashers = ['dishwasher']

const rules = [
  { drawing: 'breaker', words: /מורידים את המפסק/ },
  { drawing: 'unplug', words: /מנתקים (את התקע|מהחשמל)/ },

  { drawing: 'runAirConditioner', words: /מפעילים|מרימים את המפסק/, types: airConditioners },
  { drawing: 'openAirConditioner', words: /שולפים את המסננים/, types: airConditioners },
  { drawing: 'washAirFilter', words: /מסננים|שוטפים/, types: airConditioners },
  { drawing: 'cleanVent', words: /תריס/, types: airConditioners },
  { drawing: 'closeAirConditioner', words: /מכסה/, types: airConditioners },
  { drawing: 'wipeAirConditioner', words: /מנגבים|פתחי האוויר/, types: airConditioners },
  { drawing: 'cleanHoseEnd', words: /בוץ|עלים/, types: airConditioners },
  { drawing: 'findHoseEnd', words: /צינור|הקצה/, types: airConditioners },

  { drawing: 'paperTest', words: /דף נייר/ },
  { drawing: 'levelFridge', words: /פלס/, types: fridges },
  { drawing: 'defrost', words: /קרח|מפשירים עם/, types: fridges },
  { drawing: 'flushDrain', words: /מזליפים|מזרק/, types: fridges },
  { drawing: 'vacuumBack', words: /אבק/, types: fridges },
  { drawing: 'fridgeDrainHole', words: /חור|פתח/, types: fridges },
  { drawing: 'fridgeSound', words: /רעש/, types: fridges },
  { drawing: 'fridgeDone', words: /אחרי יום|מחברים/, types: fridges },

  { drawing: 'cleanSprayArm', words: /קיסם/, types: dishwashers },
  { drawing: 'removeSprayArm', words: /משחררים את הזרועות/, types: dishwashers },
  { drawing: 'turnSprayArm', words: /מסובבים כל זרוע/, types: dishwashers },
  { drawing: 'pumpHole', words: /שברי/, types: dishwashers },
  { drawing: 'sponge', words: /ספוג/, types: dishwashers },
  { drawing: 'sinkHose', words: /כיור/ },

  { drawing: 'washerRelease', words: /לשונית/, types: washers },
  { drawing: 'washerFlap', words: /מכסה השירות/, types: washers },
  { drawing: 'washerBowl', words: /לקערה/, types: washers },
  { drawing: 'washerDoor', words: /סוגרים ופותחים/, types: washers },
  { drawing: 'level', words: /פלס/ },
  { drawing: 'belt', words: /רצועה/, types: washers },
  { drawing: 'turnDrum', words: /התוף ביד/, types: washers },

  { drawing: 'findLeak', words: /טיפות|נזילה/ },
  { drawing: 'closeTapAndHose', words: /פותחים את צינור הכניסה/ },
  { drawing: 'inletFilter', words: /הרשת/ },
  { drawing: 'flowTest', words: /זרם/ },
  { drawing: 'hoseConnected', words: /טפטוף/ },
  { drawing: 'tightenLatch', words: /בורג|סוגר שבור/ },
  { drawing: 'closeDoor', words: /סוגרים את הדלת/ },
  { drawing: 'doorBlocked', words: /חוסמים את הסגירה/ },
  { drawing: 'wipeSeal', words: /אטם/ },
  { drawing: 'runWasher', words: /תוכנית|מפעילים/, types: washers },
  { drawing: 'runMachine', words: /תוכנית|מפעילים/ },
  { drawing: 'washerFilter', words: /מסנן/, types: washers },
  { drawing: 'washDishFilter', words: /מסנן/, types: dishwashers },
  { drawing: 'tightenHose', words: /צינור/ },
]

// When no rule fits: the appliance itself with a flashlight
const generalDrawings = {
  washer: 'inspectWasher',
  dryer: 'inspectWasher',
  fridge: 'inspectFridge',
  freezer: 'inspectFridge',
  airConditioner: 'inspectAirConditioner',
}

export function findDrawing({ title, text }, type) {
  const step = `${title} ${text}`
  const rule = rules.find(({ words, types }) => (!types || types.includes(type)) && words.test(step))
  return rule?.drawing ?? generalDrawings[type] ?? 'inspectMachine'
}
