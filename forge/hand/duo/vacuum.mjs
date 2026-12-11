// forge/hand/duo/vacuum.mjs: a canister vacuum cleaner: tinted canister on a wheel, an accent hose looping up to a handle and a straight wand down to a wide tinted floor nozzle.
const TINT = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const CAN = 'M2.5 19.5 V15.5 C2.5 13.3 4.3 11.5 6.5 11.5 H7.5 C9.7 11.5 11.5 13.3 11.5 15.5 V19.5 Z'
const HEAD = 'M14.25 21.5 C14.25 20.1 15.35 19 16.75 19 H20 C20.85 19 21.5 19.65 21.5 20.5 V21.5 Z'
export default function render() {
  return [
    ['path', { d: CAN, ...TINT, class: 'wm-k' }],
    ['path', { d: HEAD, ...TINT, class: 'wm-k' }],
    ['path', { d: 'M8.5 11.5 C8.5 7 9 3.5 12.25 3.5 C14.25 3.5 14.75 5 15 6', stroke: ACC, class: 'wm-a' }],
    ['path', { d: 'M14.25 4.75 L16.25 4.25 M15.25 4.5 L18.25 19', class: 'wm-k' }],
    ['path', { d: CAN, class: 'wm-k' }],
    ['path', { d: HEAD, class: 'wm-k' }],
    ['circle', { cx: 7, cy: 19.75, r: 1.75, fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', class: 'wm-k' }],
  ]
}
