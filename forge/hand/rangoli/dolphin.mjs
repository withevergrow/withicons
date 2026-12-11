// forge/hand/rangoli/dolphin.mjs — a dolphin leaping in one smooth arc: a single tapered festive-glow body from the
// two-lobed fluke at the lower left up over the back to the domed head and beak at the right, a swept dorsal fin, a
// violet flipper, a cream belly line, an eye and a violet splash below (the generated drawing was fragmented and
// spiky). Motion: the whole dolphin rocks (wm-k); the splash is wm-deco.
import { col } from '../../styles/_rangoli-core.mjs'
import { petal } from '../../styles/_rangoli-motifs.mjs'

const N = 'dolphin'
const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
// centreline: cubic from the tail stock to the beak tip
const P = [[4.6, 17.6], [5.6, 9.6], [12.8, 4.6], [21.4, 11.4]]
const B = (t, k) => { const u = 1 - t; return u * u * u * P[0][k] + 3 * u * u * t * P[1][k] + 3 * u * t * t * P[2][k] + t * t * t * P[3][k] }
const D = (t, k) => { const u = 1 - t; return 3 * u * u * (P[1][k] - P[0][k]) + 6 * u * t * (P[2][k] - P[1][k]) + 3 * t * t * (P[3][k] - P[2][k]) }
// half-width: thin tail stock, full belly, domed head, short beak
const HW = [[0, 0.45], [0.2, 1.1], [0.55, 2.2], [0.78, 1.9], [0.88, 1.35], [0.92, 0.75], [1, 0.42]]
const hw = t => { for (let i = 1; i < HW.length; i++) if (t <= HW[i][0]) { const [a, va] = HW[i - 1], [b, vb] = HW[i]; const s = (t - a) / (b - a), e = s * s * (3 - 2 * s); return va + (vb - va) * e } return 0.42 }
const frame = t => { const x = B(t, 0), y = B(t, 1), dx = D(t, 0), dy = D(t, 1), l = Math.hypot(dx, dy); return { p: [x, y], u: [dx / l, dy / l], n: [dy / l, -dx / l] } } // n points to the back (up/left)
function body(dy = 0) {
  const n = 40, top = [], bot = []
  for (let i = 0; i <= n; i++) {
    const t = i / n, { p, n: m } = frame(t), w = hw(t)
    top.push([r2(p[0] + m[0] * w), r2(p[1] + m[1] * w + dy)]); bot.push([r2(p[0] - m[0] * w), r2(p[1] - m[1] * w + dy)])
  }
  const e = frame(1), cap = [0.5, 1].map(k => [r2(e.p[0] + e.u[0] * 0.42 * k + e.n[0] * 0.3 * (1 - k)), r2(e.p[1] + e.u[1] * 0.42 * k + e.n[1] * 0.3 * (1 - k) + dy)])
  const pts = [...top, ...cap, ...bot.reverse()]
  return 'M' + pts.map(q => q.join(' ')).join('L') + 'Z'
}
const at = (t, s, k) => { const { p, u, n } = frame(t); return [r2(p[0] + n[0] * s + u[0] * k), r2(p[1] + n[1] * s + u[1] * k)] }
export default function render() {
  const fin = (() => { const a = at(0.45, 1.6, -1.2), b = at(0.45, 4.2, -2.4), c = at(0.45, 1.6, 1.4), q = at(0.45, 3.4, 0.4); return `M${a.join(' ')}Q${at(0.45, 3, -1.8).join(' ')} ${b.join(' ')}Q${q.join(' ')} ${c.join(' ')}Z` })()
  const t0 = frame(0), back = Math.atan2(-t0.u[1], -t0.u[0])
  const fluke = [-62, 62].map(d => petal(t0.p[0], t0.p[1], back + d * Math.PI / 180, 0, 3.4, 1)).join('')
  const flip = (() => { const a = at(0.62, -1.6, -0.6), b = at(0.62, -1.6, 0.9), tip = at(0.62, -3.8, -1.2); return `M${a.join(' ')}Q${at(0.62, -3, 0.2).join(' ')} ${tip.join(' ')}Q${at(0.62, -2.4, -1.2).join(' ')} ${b.join(' ')}Z` })()
  const belly = `M${at(0.4, -1.3, 0).join(' ')}Q${at(0.62, -1.75, 0).join(' ')} ${at(0.86, -0.95, 0).join(' ')}`
  const eye = at(0.83, 0.55, 0), shine = `M${at(0.3, 0.95, 0).join(' ')}Q${at(0.45, 1.45, 0).join(' ')} ${at(0.58, 1.6, 0).join(' ')}`
  const shade = d => d.replace(/(-?\d*\.?\d+) (-?\d*\.?\d+)/g, (m, x, y) => `${x} ${r2(+y + 0.55)}`)
  return [
    ['defs', {}, [
      ['radialGradient', { id: id(0), cx: 9, cy: 6, r: 16, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]],
      ['linearGradient', { id: id(1), x1: 3, y1: 6, x2: 18, y2: 22, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]],
    ]],
    ['path', { d: shade(body() + fin + fluke), fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: fin + fluke, fill: url(0), class: 'wm-k' }],
    ['path', { d: body(), fill: url(0), class: 'wm-k' }],
    ['path', { d: belly, fill: 'none', stroke: col('edge'), 'stroke-opacity': 0.85, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: flip, fill: url(1), class: 'wm-k' }],
    ['circle', { cx: eye[0], cy: eye[1], r: 0.72, fill: col('shadow'), class: 'wm-k' }],
    ['circle', { cx: r2(eye[0] - 0.22), cy: r2(eye[1] - 0.22), r: 0.24, fill: col('shine'), class: 'wm-k' }],
    ['path', { d: shine, fill: 'none', stroke: col('shine'), 'stroke-opacity': 0.7, 'stroke-width': 0.55, 'stroke-linecap': 'round', class: 'wm-shine' }],
    ['path', { d: 'M13.2 20.6Q15.4 19 17.6 20.6M18.6 18.6Q19.6 17.6 20.6 18.6', fill: 'none', stroke: url(1), 'stroke-width': 0.9, 'stroke-linecap': 'round', class: 'wm-deco' }],
    ['circle', { cx: 16.4, cy: 17.6, r: 0.55, fill: url(1), class: 'wm-deco' }],
  ]
}
