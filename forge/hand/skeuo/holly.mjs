// skeuo / holly: two glossy spiky green holly leaves fanning down from a cluster of three lacquered red berries.
import { parsePath, setD } from '../../kernel/geom.mjs'
import { setOf, differenceSets, translateSet, erode } from '../../kernel/bool.mjs'
const SH = 'var(--with-skeuo-shadow, #15110D)'
const SHINE = 'var(--with-skeuo-shine, #FFFFFF)'
const R = (role, hex) => `var(--with-skeuo-${role}, ${hex})`
const f = n => +(+n).toFixed(2)
const toSet = d => setOf(parsePath(d).map(s => s.pts))
// one lacquered piece in the style's top-left light: body, a bottom-right shade, a top-left glaze, a crisp edge
function piece(d, fill, edge, cls = 'wm-k', o = {}) {
  const S = toSet(d), k = o.k ?? 1
  const sh = setD(differenceSets(S, translateSet(S, -0.55 * k, -0.75 * k)), 0.05)
  const hi = setD(differenceSets(erode(S, 0.32 * k), translateSet(S, 0.6 * k, 0.8 * k)), 0.05)
  const out = [['path', { d, fill, class: cls }]]
  if (sh) out.push(['path', { d: sh, fill: SH, 'fill-opacity': o.sh ?? '0.26', 'fill-rule': 'evenodd', class: cls }])
  if (hi) out.push(['path', { d: hi, fill: SHINE, 'fill-opacity': o.hi ?? '0.45', 'fill-rule': 'evenodd', class: cls }])
  out.push(['path', { d, fill: 'none', stroke: edge, 'stroke-width': o.w ?? '0.55', 'stroke-linejoin': 'round', class: cls }])
  return out
}
const drop = (d, dx = 0.45, dy = 0.75, op = '0.2') => ['path', { d: setD(translateSet(toSet(d), dx, dy), 0.05), fill: SH, 'fill-opacity': op, 'fill-rule': 'evenodd', class: 'wm-shadow' }]
const glint = (d, w = '0.7', op = '0.85', cls = 'wm-shine') => ['path', { d, fill: 'none', stroke: SHINE, 'stroke-width': w, 'stroke-opacity': op, 'stroke-linecap': 'round', class: cls }]
const LEAF = R('c1', '#2E8B3A'), LEAF_E = R('edge', '#0F3D17'), VEIN = R('c3', '#A5D6A7')
const BERRY = R('c2', '#D7263D'), BERRY_E = R('edge', '#6E0F18')
// a holly leaf from base (bx, by) along angle a: three spikes a side with scooped edges between them
function leaf(bx, by, a, L = 11.4, W = 3.2) {
  const c = Math.cos(a), s = Math.sin(a)
  const P = (u, v) => `${f(bx + u * c - v * s)} ${f(by + u * s + v * c)}`
  const top = [[0, 0], [1.9, 0.78 * W], [4.7, W], [7.6, 0.86 * W], [L, 0]]
  let d = `M${P(0, 0)}`
  const edge = sgn => {
    const pts = sgn > 0 ? top : [...top].reverse()
    for (let i = 1; i < pts.length; i++) {
      const [u0, v0] = pts[i - 1], [u1, v1] = pts[i]
      d += `Q${P((u0 + u1) / 2, sgn * ((v0 + v1) / 2 - 0.95))} ${P(u1, sgn * v1)}`
    }
  }
  edge(1); edge(-1)
  return { d: d + 'Z', vein: `M${P(0.6, 0)}Q${P(L / 2, -0.25)} ${P(L - 1.4, 0)}` }
}
const A = leaf(11.2, 10.8, Math.PI * 0.8), B = leaf(12.8, 10.8, Math.PI * 0.2)
const BERRIES = [[9.9, 8.8], [14.1, 8.8], [12, 5.5]]
const circ = (x, y, r) => `M${f(x + r)} ${y}A${r} ${r} 0 1 1 ${f(x - r)} ${y}A${r} ${r} 0 1 1 ${f(x + r)} ${y}Z`
export default function render() {
  const out = [drop(A.d), drop(B.d)]
  for (const L of [A, B]) {
    out.push(...piece(L.d, LEAF, LEAF_E))
    out.push(['path', { d: L.vein, fill: 'none', stroke: VEIN, 'stroke-width': '0.6', 'stroke-opacity': '0.9', 'stroke-linecap': 'round', class: 'wm-k' }])
  }
  out.push(drop(BERRIES.map(([x, y]) => circ(x, y, 2.15)).join(''), 0.35, 0.6, '0.25'))
  for (const [x, y] of BERRIES) {
    out.push(...piece(circ(x, y, 2.15), BERRY, BERRY_E, 'wm-a', { k: 0.8 }))
    out.push(['circle', { cx: f(x - 0.75), cy: f(y - 0.75), r: '0.5', fill: SHINE, 'fill-opacity': '0.9', class: 'wm-shine' }])
  }
  return out
}
