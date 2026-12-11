// forge/hand/soft3d/peacock-feather.mjs — a peacock feather leaning to the upper right: a pale quill curving up from the
// lower left, a green teardrop vane with fringed barbs trailing down its sides and loose wisps lower on the quill, and
// the eye at the top: a gold-green ring, a teal ring and a deep blue heart. Replaces the red-and-green coil that read
// as a target or a tape measure. Roles (peacock palettes): vane c1, teal ring c2, eye c3, gold ring + quill c4.
// Motion: feather wm-k (sways from the quill base), the eye wm-a (shimmers).
const N = 'peacock-feather'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// an ellipse turned by deg (baked: an arc with an x-axis rotation, no transform)
const rell = (x, y, rx, ry, deg) => { const t = deg * Math.PI / 180, c = Math.cos(t) * rx, s = Math.sin(t) * rx
  return `M${q(x - c, y - s)}A${f(rx)} ${f(ry)} ${f(deg)} 1 0 ${q(x + c, y + s)}A${f(rx)} ${f(ry)} ${f(deg)} 1 0 ${q(x - c, y - s)}Z` }
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.35 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// face light from the upper left (0), a diagonal tone (1)
const GR = () => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
]
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls, g = 0, dx, dy, sh = 0.28) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': sh }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
const pol = (cx, cy, r, deg) => { const t = deg * Math.PI / 180; return [cx + r * Math.cos(t), cy + r * Math.sin(t)] }
const C1 = v('c1', '#2E7D32'), C2 = v('c2', '#00ACC1'), C3 = v('c3', '#1A237E'), C4 = v('c4', '#C0CA33'), TN = v('tint', '#F3EBD3')
// the feather's own frame: s along the quill from the base, w across it
const B = [5, 21], A = [0.63, -0.776], NR = [0.776, 0.63], DEG = -50.93
const L = (s, w) => [B[0] + A[0] * s + NR[0] * w, B[1] + A[1] * s + NR[1] * w], Q = (s, w) => q(...L(s, w))
export default function render() {
  const out = [['defs', {}, GR().slice(0, 1)], ...ground(10.8, 21.4, 7.6)]
  // the quill, base to the eye
  out.push(S(`M${Q(0, 0)}C${Q(5, -0.6)} ${Q(10, -0.4)} ${Q(17, 0)}`, TN, 1, {}, 'wm-k'))
  out.push(S(`M${Q(0.3, 0.25)}C${Q(5, -0.35)} ${Q(10, -0.15)} ${Q(14, 0.25)}`, SH, 0.35, { 'stroke-opacity': 0.25 }, 'wm-k'))
  // loose wisps low on the quill, then the fringe of barbs along the vane
  const wisp = []
  for (const s of [4.4, 6.2, 8]) for (const k of [1, -1]) wisp.push(`M${Q(s, 0)}Q${Q(s + 1.2, k * 1.3)} ${Q(s + 2.4, k * 2.2)}`)
  for (const s of [10, 11.8, 13.6, 15.4]) for (const k of [1, -1]) { const w = 2.4 + (s - 10) * 0.36; wisp.push(`M${Q(s, k * (w - 1.2))}Q${Q(s + 1, k * (w + 0.4))} ${Q(s + 2, k * (w + 1.2))}`) }
  out.push(S(wisp.join(''), C1, 0.55, { 'stroke-opacity': 0.9 }, 'wm-k'))
  // the vane: a teardrop round the eye, tapering down the quill
  const VANE = `M${Q(8.4, 0)}C${Q(11, 2.8)} ${Q(14, 4.4)} ${Q(17.2, 4.3)}C${Q(20.2, 4.2)} ${Q(22.6, 2.4)} ${Q(22.6, 0)}C${Q(22.6, -2.4)} ${Q(20.2, -4.2)} ${Q(17.2, -4.3)}C${Q(14, -4.4)} ${Q(11, -2.8)} ${Q(8.4, 0)}Z`
  out.push(...solid(VANE, C1, 'wm-k', 0, 0.35, 0.45, 0.3))
  // barb texture inside the vane
  const bt = []
  for (const s of [10.6, 12.6, 14.4]) for (const k of [1, -1]) bt.push(`M${Q(s - 0.6, 0)}L${Q(s + 1, k * (1.4 + (s - 10) * 0.32))}`)
  out.push(S(bt.join(''), SN, 0.35, { 'stroke-opacity': 0.35 }, 'wm-k'))
  // the eye: gold-green ring, teal ring, deep blue heart, a glint
  const [ex, ey] = L(17.8, 0)
  out.push(P(rell(ex, ey, 3.3, 2.75, DEG), { fill: C4 }, 'wm-a'))
  out.push(P(rell(ex, ey, 2.55, 2.1, DEG), { fill: C2 }, 'wm-a'), P(rell(ex, ey, 2.55, 2.1, DEG), { fill: u(0) }, 'wm-a'))
  const [hx, hy] = L(17.3, 0)
  out.push(P(rell(hx, hy, 1.55, 1.25, DEG), { fill: C3 }, 'wm-a'))
  out.push(P(ell(hx - 0.45, hy - 0.4, 0.38), { fill: SN, 'fill-opacity': 0.75 }, 'wm-shine'))
  // studio highlight along the vane's upper left edge
  out.push(S(`M${Q(11.6, -2.6)}C${Q(14, -3.6)} ${Q(16.6, -3.8)} ${Q(19, -3.4)}`, SN, 0.55, { 'stroke-opacity': 0.5 }, 'wm-shine'))
  return out
}
