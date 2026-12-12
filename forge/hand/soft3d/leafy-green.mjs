// forge/hand/soft3d/leafy-green.mjs — a head of leafy greens: two broad ruffled leaves fanning up from one stalk at the
// lower left, the front leaf bright with a pale midrib and branching veins, the back leaf deeper green. Replaces the
// teal scalloped disc that read as a badge. Roles (leafy-green palettes): leaf c1, veins c2, back leaf c3, light c4.
// Motion: everything wm-k (it sways from the stalk at the lower left).
const N = 'leafy-green'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.35 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// face light from the upper left (0), a diagonal tone (1)
const GR = (...k) => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
].filter((_, i) => !k.length || k.includes(i))
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls, g = 0, dx, dy, sh = 0.28) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': sh }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
// a smooth closed curve through points (Catmull-Rom as cubics)
const smooth = pts => { const n = pts.length, g = i => pts[(i + n) % n]
  return `M${q(...pts[0])}` + pts.map((p, i) => { const a = g(i - 1), b = g(i + 1), c = g(i + 2)
    return `C${q(p[0] + (b[0] - a[0]) / 6, p[1] + (b[1] - a[1]) / 6)} ${q(b[0] - (c[0] - p[0]) / 6, b[1] - (c[1] - p[1]) / 6)} ${q(...b)}` }).join('') + 'Z' }
const C1 = v('c1', '#6BBF4E'), C2 = v('c2', '#D9F0B8'), C3 = v('c3', '#3F8A2E'), C4 = v('c4', '#F2F7E6')
// a ruffled leaf from base b to tip t, widest past its middle, the edge waving in and out
const leaf = (b, t, W, n = 7, bulge = 0.75) => {
  const dx = t[0] - b[0], dy = t[1] - b[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L
  const at = (k, s) => { const w = W * Math.sin(Math.PI * Math.min(1, k) ** 0.85); return [b[0] + dx * k + s * nx * w, b[1] + dy * k + s * ny * w] }
  // one side as a row of outward scallops, base to tip
  const side = s => { const pts = Array.from({ length: n + 1 }, (_, i) => i === 0 ? [b[0] + s * nx * 0.7, b[1] + s * ny * 0.7] : at(i / n, s))
    return pts.slice(1).map((p, i) => { const o = pts[i], ex = p[0] - o[0], ey = p[1] - o[1], l = Math.hypot(ex, ey)
      let px = -ey / l, py = ex / l; if (px * nx * s + py * ny * s < 0) { px = -px; py = -py }
      const g = i === 0 ? 0.2 : bulge; return { o, p, c: [(o[0] + p[0]) / 2 + px * g, (o[1] + p[1]) / 2 + py * g] } }) }
  const A = side(-1), Bs = side(1)
  return `M${q(...A[0].o)}` + A.map(e => `Q${q(...e.c)} ${q(...e.p)}`).join('') + Bs.reverse().map(e => `Q${q(...e.c)} ${q(...e.o)}`).join('') + 'Z'
}
const pt = (b, t, k, o = 0) => { const dx = t[0] - b[0], dy = t[1] - b[1], L = Math.hypot(dx, dy); return [b[0] + dx * k - dy / L * o, b[1] + dy * k + dx / L * o] }
export default function render() {
  const out = [['defs', {}, GR(0, 1)], ...ground(11.6, 21.4, 8.6)]
  const B = [4.4, 20.2], TB = [10.4, 1.8], TF = [21.4, 6.4]
  // back leaf
  const BK = leaf(B, TB, 4.4, 6, 0.6)
  out.push(P(mv(BK, 0.35, 0.45), { fill: C3 }, 'wm-k'), P(mv(BK, 0.35, 0.45), { fill: SH, 'fill-opacity': 0.3 }, 'wm-k'))
  out.push(P(BK, { fill: C3 }, 'wm-k'), P(BK, { fill: u(1) }, 'wm-k'))
  out.push(S(`M${q(...B)}Q${q(...pt(B, TB, 0.5, 0.4))} ${q(...pt(B, TB, 0.8))}`, C2, 0.6, { 'stroke-opacity': 0.5 }, 'wm-k'))
  // front leaf
  const FR = leaf(B, TF, 5.6, 8, 0.75)
  out.push(P(mv(FR, 0.35, 0.5), { fill: C1 }, 'wm-k'), P(mv(FR, 0.35, 0.5), { fill: SH, 'fill-opacity': 0.3 }, 'wm-k'))
  out.push(P(FR, { fill: C1 }, 'wm-k'), P(FR, { fill: u(0) }, 'wm-k'))
  // pale midrib, thick at the stalk, and branching veins
  const M1 = pt(B, TF, 0.5, -0.5), M2 = pt(B, TF, 0.88)
  out.push(P(`M${q(B[0] - 0.6, B[1] - 0.6)}Q${q(...M1)} ${q(...M2)}Q${q(...pt(B, TF, 0.5, -0.1))} ${q(B[0] + 0.9, B[1] + 0.4)}Z`, { fill: C2 }, 'wm-k'))
  const V = []
  for (const k of [0.28, 0.46, 0.64]) for (const s of [-1, 1]) {
    const a = pt(B, TF, k, -0.3), c = pt(B, TF, k + 0.13, s * 3.1 * Math.sin(Math.PI * (k + 0.13) ** 0.85)), m = pt(B, TF, k + 0.03, s * 1.5 * Math.sin(Math.PI * (k + 0.03) ** 0.85))
    V.push(`M${q(...a)}Q${q(...m)} ${q(...c)}`)
  }
  out.push(S(V.join(''), C2, 0.5, { 'stroke-opacity': 0.75 }, 'wm-k'))
  // studio light along the upper edge
  out.push(S(`M${q(...pt(B, TF, 0.35, -5))}Q${q(...pt(B, TF, 0.52, -6.6))} ${q(...pt(B, TF, 0.7, -5.4))}`, C4, 0.6, { 'stroke-opacity': 0.75 }, 'wm-shine'))
  return out
}
