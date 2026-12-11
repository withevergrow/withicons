// forge/hand/duo/roller-coaster.mjs: a roller coaster: one bold wave of track (tall hill, dip, second rise) over a tinted mass on three evenly spaced struts, with an accent car riding the crest.
const TINT = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const TRACK = 'M2 16 C3.75 16 4.5 6.75 9 6.75 C13.5 6.75 13.75 17.25 17.25 17.25 C19.75 17.25 20.25 13 22 13'
const CART = 'M5.75 2.5 H7.75 V3.75 H12.75 V4.5 C12.75 5.2 12.2 5.75 11.5 5.75 H7 C6.3 5.75 5.75 5.2 5.75 4.5 Z'
// tint only between the outer struts: sample the track and close it to the ground
const SEG = [[[2, 16], [3.75, 16], [4.5, 6.75], [9, 6.75]], [[9, 6.75], [13.5, 6.75], [13.75, 17.25], [17.25, 17.25]], [[17.25, 17.25], [19.75, 17.25], [20.25, 13], [22, 13]]]
const bez = ([a, b, c, d], t) => { const u = 1 - t; return [0, 1].map(i => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i]) }
const r2 = v => Math.round(v * 100) / 100
const SAMP = SEG.flatMap(s => Array.from({ length: 40 }, (_, i) => bez(s, i / 40))).filter(([x]) => x >= 4.5 && x <= 20)
const MASS = 'M4.5 21.5 ' + SAMP.filter((_, i) => i % 3 === 0).map(([x, y]) => `L${r2(x)} ${r2(y)}`).join(' ') + ' L20 21.5 Z'
export default function render() {
  return [
    ['path', { d: MASS, ...TINT }],
    ['path', { d: 'M4.5 11 V21.5 M13 11.5 V21.5 M20 15 V21.5 M2 21.5 H22' }],
    ['path', { d: TRACK }],
    ['path', { d: CART, ...TINT, class: 'wm-s' }],
    ['path', { d: CART, stroke: ACC, class: 'wm-s' }],
  ]
}
