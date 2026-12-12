// forge/hand/duo/hotel.mjs: a hotel: a tinted building with an accent sign bar on the roof, two rows of windows and an arched entrance door on a ground line.
const TINT = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const BLDG = 'M4.5 21.5 V9 A1.5 1.5 0 0 1 6 7.5 H18 A1.5 1.5 0 0 1 19.5 9 V21.5 Z'
const SIGN = 'M7.5 2.5 H16.5 A1 1 0 0 1 17.5 3.5 V4.5 A1 1 0 0 1 16.5 5.5 H7.5 A1 1 0 0 1 6.5 4.5 V3.5 A1 1 0 0 1 7.5 2.5 Z'
const DOOR = 'M10 21.5 V18.5 A2 2 0 0 1 14 18.5 V21.5'
export default function render() {
  return [
    ['path', { d: BLDG, ...TINT }],
    ['path', { d: BLDG }],
    ['path', { d: 'M2 21.5 H22' }],
    ['path', { d: 'M9 5.5 V7.5 M15 5.5 V7.5' }],
    ['path', { d: SIGN, ...TINT, class: 'wm-deco' }],
    ['path', { d: SIGN, stroke: ACC, class: 'wm-deco' }],
    ['path', { d: 'M8 11 H9 M11.5 11 H12.5 M15 11 H16 M8 14.5 H9 M11.5 14.5 H12.5 M15 14.5 H16' }],
    ['path', { d: DOOR, stroke: ACC, class: 'wm-a' }],
  ]
}
