// forge/hand/rangoli/christmas-candle.mjs — a tall wax candle in festive glow with a wax drip and a bright flame, set on
// a simple ring of two spiky holly leaves with three round berries, the berries clear of the candle (the generated
// drawing buried a tiny candle in a lumpy bush). Motion: candle wm-k, flame wm-a (flickers at 12 7), holly wm-deco.
import { col } from '../../styles/_rangoli-core.mjs'
import { flame } from '../../styles/_rangoli-motifs.mjs'

const N = 'christmas-candle'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const f = v => +v.toFixed(2)
const body = dy => `M8.8 ${8.8 + dy}A1.2 1.2 0 0 1 10 ${7.6 + dy}H14A1.2 1.2 0 0 1 15.2 ${8.8 + dy}V${19 + dy}H8.8Z`
// holly leaf from base (bx,by) along angle ang (deg), length L, half-width W: spike tips joined by concave scallops
function holly(bx, by, ang, L, W) {
  const a = ang * Math.PI / 180, u = [Math.cos(a), Math.sin(a)], n = [-u[1], u[0]]
  const p = (t, w) => `${f(bx + u[0] * t * L + n[0] * w)} ${f(by + u[1] * t * L + n[1] * w)}`
  const prof = t => W * Math.pow(Math.sin(Math.PI * t), 0.7)
  const ts = [0, 0.27, 0.52, 0.76, 1]
  const side = s => {
    let d = ''
    const seq = s > 0 ? ts : [...ts].reverse()
    for (let i = 1; i < seq.length; i++) {
      const t0 = seq[i - 1], t1 = seq[i], tm = (t0 + t1) / 2, end = t1 === 0 || t1 === 1 ? 0 : prof(t1) + 0.35
      d += `Q${p(tm, s * prof(tm) * 0.55)} ${p(t1, s * end)}`
    }
    return d
  }
  return `M${p(0, 0)}` + side(1) + side(-1) + 'Z'
}

export default function render() {
  const [fo, fi] = flame(12, 6.7, 4.8)
  const leaves = holly(10.9, 20.4, 192, 7.6, 1.7) + holly(13.1, 20.4, -12, 7.6, 1.7)
  const ld = holly(10.9, 21, 192, 7.6, 1.7) + holly(13.1, 21, -12, 7.6, 1.7)
  const bc = [[12, 21], [10.3, 21.7], [13.7, 21.7]]
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 10, cy: 9.5, r: 12, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 3, y1: 18, x2: 21, y2: 22, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
      ['radialGradient', { id: id(2), cx: 12, cy: 5, r: 4, gradientUnits: 'userSpaceOnUse' }, [st(0, col('accent')), st(0.5, col('accent')), st(1, col('c1'))]],
    ]],
    ['path', { d: body(0.6) + ld, fill: col('shadow'), 'fill-opacity': 0.4, class: 'wm-shadow' }],
    ['path', { d: leaves, fill: url(1), stroke: url(1), 'stroke-width': 0.35, 'stroke-linejoin': 'round', class: 'wm-deco' }],
    ['path', { d: body(0), fill: url(0), class: 'wm-k' }],
    ['path', { d: 'M8.8 9.8C8.8 8.6 9.4 7.6 10.4 7.6H13.6C14.6 7.6 15.2 8.6 15.2 9.6C15.2 10.4 14.4 10.6 14.1 10.2C13.8 9.8 13.4 10 13.4 10.8V12.4C13.4 13.1 12.4 13.1 12.4 12.4V10.6C12.4 10.1 11.9 9.9 11.4 10.3C10.6 10.8 10.2 10.3 9.9 10.1C9.5 9.9 8.8 10.4 8.8 9.8Z', fill: col('edge'), 'fill-opacity': 0.9, class: 'wm-k' }],
    ['path', { d: 'M12 7.6V6.5', stroke: col('ink'), 'stroke-width': 0.7, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: fo, fill: url(2), class: 'wm-a' }],
    ['path', { d: fi, fill: col('shine'), 'fill-opacity': 0.85, class: 'wm-a' }],
    ...bc.map(([x, y]) => ['circle', { cx: x, cy: y, r: 1, fill: col('c2'), stroke: col('accent'), 'stroke-width': 0.45, class: 'wm-deco' }]),
    ['path', { d: 'M9.8 17.6V11.8', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}
