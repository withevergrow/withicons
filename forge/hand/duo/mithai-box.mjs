// forge/hand/duo/mithai-box.mjs: an open mithai box seen from above: a tinted tray holding a row of accent diamond sweets (kaju katli), its lid hinged at the back and slanting open behind.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const TRAY = 'M3 11 H21 V19.5 A2 2 0 0 1 19 21.5 H5 A2 2 0 0 1 3 19.5 Z'
const LID = 'M3 11 L5.25 4.5 A1 1 0 0 1 6.2 3.75 H17.8 A1 1 0 0 1 18.75 4.5 L21 11'
const gem = (cx, cy, w, h) => `M${cx} ${cy - h} L${cx + w} ${cy} L${cx} ${cy + h} L${cx - w} ${cy} Z`
const SWEETS = [gem(7.5, 16.25, 2, 2.75), gem(12, 16.25, 2, 2.75), gem(16.5, 16.25, 2, 2.75)].join(' ')
export default function render() {
  return [
    ['path', { d: `${LID} Z`, ...TONE }],
    ['path', { d: TRAY, ...TONE }],
    ['path', { d: LID }],
    ['path', { d: TRAY }],
    ['path', { d: SWEETS, ...TONE, class: 'wm-a' }],
    ['path', { d: SWEETS, stroke: ACC, class: 'wm-a' }],
  ]
}
