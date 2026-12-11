// forge/hand/duo/pandal.mjs: a festival pandal: a bold tinted peaked canopy with a finial, an accent drape swag under the eave, and two thick tinted pillars on a ground line.
const TINT = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const ROOF = 'M2.5 10 C6.5 8.75 9.75 6.25 12 3.5 C14.25 6.25 17.5 8.75 21.5 10 Z'
const PILLARS = 'M4.5 10 H7.5 V21.5 H4.5 Z M16.5 10 H19.5 V21.5 H16.5 Z'
const DRAPE = 'M7.5 10 C9 13.75 15 13.75 16.5 10'
export default function render() {
  return [
    ['path', { d: ROOF, ...TINT }],
    ['path', { d: PILLARS, ...TINT }],
    ['path', { d: PILLARS }],
    ['path', { d: ROOF }],
    ['path', { d: 'M12 3.5 V2' }],
    ['path', { d: DRAPE, stroke: ACC, class: 'wm-a' }],
    ['path', { d: 'M2 21.5 H22' }],
  ]
}
