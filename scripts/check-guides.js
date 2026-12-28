// Run with: npm run check:guides
// Checks that every fault with a home repair has a guide, and that every step has a drawing.
import { readFileSync } from 'node:fs'
import { applianceTypes } from '../src/data/appliances.js'
import { getDiagnosis } from '../src/data/diagnosis.js'
import { getGuide } from '../src/data/guides.js'
import { findDrawing } from '../src/data/stepDrawings.js'
import { getSymptoms } from '../src/data/symptoms.js'

// Node cannot import JSX, so the names are read from the text of the file
const scenesFile = new URL('../src/components/StepDrawing/scenes.jsx', import.meta.url)
const drawings = new Set([...readFileSync(scenesFile, 'utf8').matchAll(/^ {2}(\w+): /gm)].map((match) => match[1]))

const problems = []
const automatic = []
const counts = { faults: 0, technicianOnly: 0, steps: 0 }

for (const type of [...applianceTypes.map((item) => item.id), 'other']) {
  for (const symptom of getSymptoms(type)) {
    const name = `${type} / ${symptom.name}`
    const { diy, module } = getDiagnosis({
      appliance: { type, year: '', price: '' },
      fault: { symptoms: [symptom.id], errorCode: '' },
    })
    counts.faults += 1
    if (!diy) {
      counts.technicianOnly += 1
      continue
    }
    const guide = getGuide(module, type)
    if (!guide) {
      problems.push(`${name}: no guide for ${module}`)
      continue
    }
    for (const step of guide.steps) {
      counts.steps += 1
      const drawing = step.drawing ?? findDrawing(step, type)
      if (!drawings.has(drawing)) problems.push(`${name}: no drawing named ${drawing}`)
      if (!step.drawing) automatic.push(`${name}: "${step.title}" uses ${drawing}`)
    }
  }
}

console.log(`${counts.faults} faults, ${counts.technicianOnly} for a technician only, ${drawings.size} drawings`)
if (automatic.length) console.log(`Chosen automatically, worth a look:\n${automatic.join('\n')}`)
if (problems.length) {
  console.error(`Missing:\n${problems.join('\n')}`)
  process.exitCode = 1
} else {
  console.log('Every fault with a home repair has a guide, and every step has a drawing.')
}
