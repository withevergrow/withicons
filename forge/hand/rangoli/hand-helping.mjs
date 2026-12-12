// forge/hand/rangoli/hand-helping.mjs — an open hand offered palm up: a violet cuff on the left, a glowing palm with a mehndi flower, four separate fingers reaching right and a thumb raised (the generated drawing merged sleeve and hand into a blob). Motion: whole hand floats.
import { sparkle, disc } from '../../styles/_rangoli-motifs.mjs'
const N = 'hand-helping'
import { col } from '../../styles/_rangoli-core.mjs'

const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
// the same path dropped by dy (absolute M L C Q H V Z only): the thin depth lip under a shape
const sh = (d, dy = 0.6) => d.replace(/([MLCQHVZ])([^MLCQHVZ]*)/g, (m, c, a) => {
  const n = a.trim() ? a.trim().split(/[\s,]+/).map(Number) : []
  return c + n.map((v, i) => (c === 'V' || (c !== 'H' && i % 2)) ? r2(v + dy) : v).join(' ')
})
const ln = (d, stroke, w, cls, more = {}) => ['path', { d, fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls, ...more }]
const glow = (cx, cy, r) => ['radialGradient', { id: id(0), cx, cy, r, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]]
const second = ['linearGradient', { id: id(1), x1: 4, y1: 3, x2: 20, y2: 21, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]]
const LIP = { fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }
const SHINE = { 'stroke-opacity': 0.7 }

// fingers point right, palm up; the mehndi flower marks the open palm
const FINGERS = [[9.4, 19.4], [11.9, 20.6], [14.4, 20.2], [16.8, 18.8]]
const fingers = FINGERS.map(([y, x]) => `M13 ${y}H${x}`).join('')
const palm = 'M7.2 8.8H13.6C14.6 8.8 15 9.6 15 10.6V16.8C15 17.6 14.4 18.2 13.6 18.2H7.2Z'
const thumb = 'M11.6 9.8L15.4 6.2'
const cuff = 'M2.6 7.6H6.4C7 7.6 7.4 8 7.4 8.6V18.4C7.4 19 7 19.4 6.4 19.4H2.6Z'

export default function render() {
  const petals = Array.from({ length: 6 }, (_, k) => {
    const a = k * Math.PI / 3 - Math.PI / 2
    return ['circle', { cx: r2(10.8 + 1.3 * Math.cos(a)), cy: r2(13.4 + 1.3 * Math.sin(a)), r: 0.52, fill: col('edge'), class: 'wm-deco' }]
  })
  return [
    ['defs', {}, [glow(9, 8, 15), second]],
    ln(sh(fingers + thumb), col('shadow'), 2.1, 'wm-shadow', { 'stroke-opacity': 0.45 }),
    ['path', { d: sh(palm) + sh(cuff), ...LIP }],
    ln(fingers, url(0), 2.1, 'wm-k'),
    ln(thumb, url(0), 2.3, 'wm-k'),
    ['path', { d: palm, fill: url(0), class: 'wm-k' }],
    ['path', { d: cuff, fill: url(1), class: 'wm-k' }],
    ln('M4.2 9.6V17.4', col('shine'), 0.5, 'wm-shine', { 'stroke-opacity': 0.45 }),
    ...petals,
    ['circle', { cx: 10.8, cy: 13.4, r: 0.68, fill: col('c3'), class: 'wm-deco' }],
    ln('M14.2 8.8H18.6', col('shine'), 0.5, 'wm-shine', SHINE),
  ]
}
