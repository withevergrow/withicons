// forge/hand/duo/spray-can.mjs: an aerosol spray can: a tall tinted can with a domed shoulder, a cap with a side nozzle and a label band, spraying a faint tinted mist cone of grouped accent droplets.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const CAN = 'M4.5 11.5 C4.5 9.75 5.75 8.75 7.5 8.75 H8.5 C10.25 8.75 11.5 9.75 11.5 11.5 V19.5 A2 2 0 0 1 9.5 21.5 H6.5 A2 2 0 0 1 4.5 19.5 Z'
const BAND = 'M4.5 13 H11.5 V17.5 H4.5 Z'
const CAP = 'M6.75 5.5 H9.25 V8.75 H6.75 Z'
const MIST = 'M13 6.75 L21 3 V10.5 Z'
export default function render() {
  return [
    ['path', { d: CAN, ...TONE, class: 'wm-k' }],
    ['path', { d: BAND, ...TONE, class: 'wm-k' }],
    ['path', { d: MIST, ...TONE, class: 'wm-s' }],
    ['path', { d: 'M15.5 6.75 V7 M18.25 5 V5.25 M18.25 8.5 V8.75 M20.75 3.75 V4 M20.75 6.75 V7 M20.75 9.75 V10', stroke: ACC, class: 'wm-s' }],
    ['path', { d: CAN, class: 'wm-k' }],
    ['path', { d: 'M4.5 13 H11.5 M4.5 17.5 H11.5', class: 'wm-k' }],
    ['path', { d: CAP, class: 'wm-a' }],
    ['path', { d: 'M9.25 6.75 H11', class: 'wm-a' }],
  ]
}
