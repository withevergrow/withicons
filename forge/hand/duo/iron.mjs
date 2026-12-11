// forge/hand/duo/iron.mjs: a clothes iron in profile: a tinted body tapering to a pointed nose, a soleplate band, an open handle loop, a dial dot and accent steam rising ahead of the nose.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const BODY = 'M2.5 18 C3.75 14 7 11.5 11.5 11.5 H19 A2.5 2.5 0 0 1 21.5 14 V18 Z'
export default function render() {
  return [
    ['path', { d: BODY, ...TONE, class: 'wm-k' }],
    ['path', { d: BODY, class: 'wm-k' }],
    ['path', { d: 'M3.75 15.75 H21.5', class: 'wm-k' }],
    ['path', { d: 'M10.75 11.5 L12 7.75 A1.75 1.75 0 0 1 13.66 6.5 H19.25 A1.25 1.25 0 0 1 20.5 7.75 V11.75', class: 'wm-k' }],
    ['path', { d: 'M16.75 13.6 V13.61', 'stroke-width': 2, class: 'wm-k' }],
    ['path', { d: 'M4 10.5 C3 9.5 5 8.25 4 7 M7.5 8.5 C6.5 7.5 8.5 6.25 7.5 5', stroke: ACC, class: 'wm-a' }],
  ]
}
