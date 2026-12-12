// forge/hand/duo/blinds.mjs: window blinds half drawn: a headrail across a window frame, a tinted slatted blind over the top half, a bottom rail and a pull cord with a handle.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const FRAME = 'M4 3.5 H20 V19.5 A1 1 0 0 1 19 20.5 H5 A1 1 0 0 1 4 19.5 Z'
const BLIND = 'M4 3.5 H20 V13 H4 Z'
export default function render() {
  return [
    ['path', { d: BLIND, ...TONE, class: 'wm-a' }],
    ['path', { d: FRAME }],
    ['path', { d: 'M2.5 3.5 H21.5' }],
    ['path', { d: 'M4 6.75 H20 M4 9.75 H20', stroke: ACC, class: 'wm-a' }],
    ['path', { d: 'M4 13 H20', class: 'wm-a' }],
    ['path', { d: 'M16.5 13 V15.25', class: 'wm-a' }],
    ['path', { d: 'M16.5 15.75 V17.25', 'stroke-width': 2.75, class: 'wm-a' }],
  ]
}
