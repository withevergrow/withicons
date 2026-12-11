// forge/hand/soft3d/webhook.mjs — three glossy ring nodes in a triangle, joined by clean curved tubes that sweep round the centre
// like a pinwheel. Replaces the generated tangled rope where nodes and hooks merged.
// Roles (as the webhook palettes): tubes c1, nodes c2, c3 and c4. Motion: all wm-k (the whole icon spins about 12 13.5).
const N = 'webhook'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}L${f(x + w - r)} ${f(y)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}L${f(x + w)} ${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}L${f(x + r)} ${f(y + h)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}L${f(x)} ${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
const mv = (d, dx, dy) => d.replace(/([MLCQA])([^MLCQAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx, dy, n = 4) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const DEFS = ['defs', {}, [
  ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.36), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.22)]],
  ['radialGradient', { id: id(1), cx: 0.34, cy: 0.28, r: 0.8 }, [stop(0, SN, 0.62), stop(0.45, SN, 0.04), stop(0.78, SH, 0.04), stop(1, SH, 0.26)]],
]]
// a solid piece: its wall (depth to the lower right) in shade, then the lit face and a soft rim so light colours read on white
const solid = (d, fill, cls, g = 0, dx = 0.7, dy = 0.6, rim = 0.32) => {
  const W = wall(d, dx, dy)
  const out = [P(W, { fill }, cls), P(W, { fill: SH, 'fill-opacity': 0.28 }, cls), P(d, { fill }, cls), P(d, { fill: url(g) }, cls)]
  if (rim) out.push(P(d, { fill: 'none', stroke: SH, 'stroke-width': 0.5, 'stroke-opacity': rim, 'stroke-linejoin': 'round' }, cls))
  return out
}
const shadow = (cx, cy, rx, ry) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].map(([k, o]) => P(ell(cx, cy, rx * k, ry * k), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
export default function render() {
  const C1 = v('c1', '#34C98C'), NODES = [v('c2', '#8B5CF6'), v('c3', '#FFB938'), v('c4', '#FF6F61')]
  const n = [DEFS]
  n.push(...shadow(12, 22.4, 8, 0.6))
  const c = [12, 13.5], R = 7.6
  const pts = [-90, 30, 150].map(a => [c[0] + R * Math.cos(a * Math.PI / 180), c[1] + R * Math.sin(a * Math.PI / 180)])
  // tubes: each bows outward, clockwise, so the three read as one turning loop
  const tubes = pts.map((p, i) => {
    const q = pts[(i + 1) % 3], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
    const dx = m[0] - c[0], dy = m[1] - c[1], L = Math.hypot(dx, dy), k = 3.4
    return `M${f(p[0])} ${f(p[1])}Q${f(m[0] + dx / L * k)} ${f(m[1] + dy / L * k)} ${f(q[0])} ${f(q[1])}`
  }).join('')
  n.push(S(mv(tubes, 0.5, 0.45), SH, 2.4, { 'stroke-opacity': 0.3 }, 'wm-k'))
  n.push(S(tubes, C1, 2.2, {}, 'wm-k'))
  n.push(S(mv(tubes, -0.35, -0.35), SN, 0.5, { 'stroke-opacity': 0.55 }, 'wm-shine'))
  pts.forEach(([x, y], i) => {
    n.push(...solid(ell(x, y, 3), NODES[i], 'wm-k', 1, 0.6, 0.5, 0.3))
    n.push(P(ell(x + 0.1, y + 0.1, 1.15), { fill: SH, 'fill-opacity': 0.35 }, 'wm-k'), P(ell(x, y, 1.05), { fill: v('tint', '#FFFFFF') }, 'wm-k'))
  })
  return n
}
