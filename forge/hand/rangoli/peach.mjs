// forge/hand/rangoli/peach.mjs — a peach: a two-lobed glowing fruit blushing to c3 at the rim, with a cleft line, a short stem and a c3 -> c4 leaf (the generated drawing read as an orange). Motion: stem + leaf wm-a.
import { sparkle, disc } from '../../styles/_rangoli-motifs.mjs'
const N = 'peach'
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

const fruit = 'M12 7.4C14.6 5.6 20 6.4 20.4 12.2C20.8 17.6 16.6 21 12 21C7.4 21 3.2 17.6 3.6 12.2C4 6.4 9.4 5.6 12 7.4Z'

export default function render() {
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 8.5, cy: 10.5, r: 13, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(0.75, col('c2')), st(1, col('c3'))]],
      second,
    ]],
    ['path', { d: sh(fruit), ...LIP }],
    ['path', { d: fruit, fill: url(0), class: 'wm-k' }],
    // the cleft
    ln('M12 7.6C10 9.8 9.4 14.2 10.8 18.4', col('shadow'), 0.9, 'wm-k', { 'stroke-opacity': 0.4 }),
    ln('M5.6 13C5.6 10.8 6.6 9.2 8.2 8.6', col('shine'), 0.6, 'wm-shine', SHINE),
    // stem and leaf
    ln('M12 7.4C12 5.8 12.3 4.6 13 3.6', col('shadow'), 1.2, 'wm-a'),
    ['path', { d: 'M12.9 5.4C14 3.2 17 2.4 19.8 3.4C18.4 5.8 15.6 6.6 12.9 5.4Z', fill: url(1), class: 'wm-a' }],
    ln('M14 5.1C15.6 4.4 17.2 4 18.6 3.8', col('edge'), 0.5, 'wm-a', { 'stroke-opacity': 0.8 }),
  ]
}
