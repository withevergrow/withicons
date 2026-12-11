// forge/hand/duo/bamboo.mjs: two bamboo stalks of different heights with clean accent joints and two separate leaves that never cross a stalk.
const TINT = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const STALKS = 'M7 3.75 A1.25 1.25 0 0 1 8.25 2.5 H9.25 A1.25 1.25 0 0 1 10.5 3.75 V21.5 H7 Z M13.5 8.25 A1.25 1.25 0 0 1 14.75 7 H15.75 A1.25 1.25 0 0 1 17 8.25 V21.5 H13.5 Z'
const LEAVES = 'M7 9 C5.75 6.75 4.25 5.75 2.25 5.5 C2.75 7.75 4.5 9 7 9 Z M17 13.5 C18.25 11.25 19.75 10.25 21.75 10 C21.25 12.25 19.5 13.5 17 13.5 Z'
export default function render() {
  return [
    ['path', { d: STALKS, ...TINT, class: 'wm-k' }],
    ['path', { d: LEAVES, ...TINT, class: 'wm-k' }],
    ['path', { d: STALKS, class: 'wm-k' }],
    ['path', { d: LEAVES, class: 'wm-k' }],
    ['path', { d: 'M7 9 H10.5 M7 15.25 H10.5 M13.5 13.5 H17 M13.5 18 H17', stroke: ACC, class: 'wm-k' }],
  ]
}
