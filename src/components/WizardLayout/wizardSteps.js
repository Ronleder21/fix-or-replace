export const wizardSteps = [
  {
    path: '/diagnosis/appliance',
    title: 'המכשיר שלך',
    back: { label: 'ביטול', to: '/' },
    next: { label: 'המשך לגיל ומחיר', to: '/diagnosis/details' },
  },
  {
    path: '/diagnosis/details',
    title: 'גיל ומחיר',
    back: { label: 'חזרה', to: '/diagnosis/appliance' },
    next: { label: 'המשך לסימפטומים', to: '/diagnosis/symptoms' },
  },
  {
    path: '/diagnosis/symptoms',
    title: 'סימפטומים',
    back: { label: 'חזרה', to: '/diagnosis/details' },
    next: { label: 'קבל המלצה', to: '/diagnosis/result' },
  },
]
