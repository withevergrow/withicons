// forge/hand/duo/ring-box.mjs: an open ring box: tinted lid standing open behind, a cushioned base in front, and a big round ring set into the cushion with an accent gem on top.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const LID = 'M4.5 15 V5 A2 2 0 0 1 6.5 3 H17.5 A2 2 0 0 1 19.5 5 V15'
const BASE = 'M3.5 15 H20.5 V19 A2 2 0 0 1 18.5 21 H5.5 A2 2 0 0 1 3.5 19 Z'
// ring: circle c(12,12.75) r3.75, only the part above the cushion line y=15
const RING = 'M8.89 15 A3.75 3.75 0 1 1 15.11 15'
const GEM = 'M10.25 6 L11.25 4.75 H12.75 L13.75 6 L12 8.25 Z'
export default function render() {
  return [
    ['path', { d: `${LID} Z`, ...TONE }],
    ['path', { d: BASE, ...TONE }],
    ['path', { d: LID }],
    ['path', { d: BASE }],
    ['path', { d: RING, class: 'wm-a' }],
    ['path', { d: GEM, ...TONE, class: 'wm-s' }],
    ['path', { d: GEM, stroke: ACC, class: 'wm-s' }],
  ]
}
