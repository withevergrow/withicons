// forge/hand/duo/hand-grab.mjs: a closed fist seen from the front: four curled knuckles divided by clear accent lines, a thumb wrapped across their base, and a cuff at the wrist.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const FIST = 'M4.5 7 A1.75 1.75 0 0 1 8 7 A1.75 1.75 0 0 1 11.5 6.25 A1.75 1.75 0 0 1 15 6.5 A1.75 1.75 0 0 1 18.5 7.5 V12.5 C18.5 14.75 17 16.25 14.75 16.25 H9 C6.5 16.25 4.5 14.25 4.5 11.75 Z'
const CUFF = 'M8.25 18.5 H15.75 A0.75 0.75 0 0 1 16.5 19.25 V20.75 A0.75 0.75 0 0 1 15.75 21.5 H8.25 A0.75 0.75 0 0 1 7.5 20.75 V19.25 A0.75 0.75 0 0 1 8.25 18.5 Z'
export default function render() {
  return [
    ['path', { d: FIST, ...TONE, class: 'wm-k' }],
    ['path', { d: CUFF, ...TONE, class: 'wm-k' }],
    ['path', { d: 'M8 7 V10.5 M11.5 6.25 V10.5 M15 6.5 V11', stroke: ACC, class: 'wm-k' }],
    ['path', { d: FIST, class: 'wm-k' }],
    ['path', { d: 'M4.5 10.5 H13 A1.75 1.75 0 0 1 13 14 H9.5', class: 'wm-k' }],
    ['path', { d: CUFF, class: 'wm-k' }],
  ]
}
