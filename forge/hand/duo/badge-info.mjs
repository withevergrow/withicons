// forge/hand/duo/badge-info.mjs: the scalloped seal of badge-alert/badge-check with a centred info glyph (round dot over a straight bar) using badge-alert's geometry, flipped.
const SEAL = 'M9.48 3.65 A2.75 2.75 0 0 1 14.52 3.65 A1.25 1.25 0 0 0 16.12 4.31 A2.75 2.75 0 0 1 19.69 7.88 A1.25 1.25 0 0 0 20.35 9.48 A2.75 2.75 0 0 1 20.35 14.52 A1.25 1.25 0 0 0 19.69 16.12 A2.75 2.75 0 0 1 16.12 19.69 A1.25 1.25 0 0 0 14.52 20.35 A2.75 2.75 0 0 1 9.48 20.35 A1.25 1.25 0 0 0 7.88 19.69 A2.75 2.75 0 0 1 4.31 16.12 A1.25 1.25 0 0 0 3.65 14.52 A2.75 2.75 0 0 1 3.65 9.48 A1.25 1.25 0 0 0 4.31 7.88 A2.75 2.75 0 0 1 7.88 4.31 A1.25 1.25 0 0 0 9.48 3.65 Z'
const ACC = 'var(--with-duo-accent, currentColor)'
export default function render() {
  return [
    ['path', { d: SEAL, fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none', class: 'wm-k' }],
    ['path', { d: 'M12 11.5 V16.5', stroke: ACC, class: 'wm-a' }],
    ['path', { d: 'M12 7.5 V8', stroke: ACC, class: 'wm-a' }],
    ['path', { d: SEAL, class: 'wm-k' }],
  ]
}
