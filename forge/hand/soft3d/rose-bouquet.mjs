// forge/hand/soft3d/rose-bouquet.mjs — a bouquet of three red roses (one on top, two below it), each a round bloom with a spiral heart, green leaves between and around them, all in a cream paper cone tied with a red bow. Replaces the generated pink-green mass whose flowers merged at 24px.
const N = 'rose-bouquet'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra = {}, cls = 'wm-k') => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
const rr = (x, y, w, h, r) => `M${q(x + r, y)}L${q(x + w - r, y)}A${f(r)} ${f(r)} 0 0 1 ${q(x + w, y + r)}L${q(x + w, y + h - r)}A${f(r)} ${f(r)} 0 0 1 ${q(x + w - r, y + h)}L${q(x + r, y + h)}A${f(r)} ${f(r)} 0 0 1 ${q(x, y + h - r)}L${q(x, y + r)}A${f(r)} ${f(r)} 0 0 1 ${q(x + r, y)}Z`
const poly = (...p) => 'M' + p.map(([x, y]) => q(x, y)).join('L') + 'Z'
// move an absolute M L C Q H V A Z path; wall() stacks moved copies into the lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQHVA])([^MLCQHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
// soft contact shadow on the ground
const ground = (cx, cy, rx, ry = 1.2) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(ry * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// 0 face light from the upper left, 1 diagonal tone, 2 rounded across x, 3 rounded across y, 4 glossy glow
const GR = (...use) => ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.32), stop(0.35, SN, 0), stop(0.6, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(3), x1: 0, y1: 0, x2: 0, y2: 1 }, [stop(0, SN, 0.4), stop(0.4, SN, 0), stop(0.6, SH, 0), stop(1, SH, 0.32)]],
  ['radialGradient', { id: id(4), cx: 0.36, cy: 0.3, r: 0.75 }, [stop(0, SN, 0.85), stop(0.28, SN, 0.25), stop(0.55, SN, 0), stop(1, SH, 0.28)]],
].filter(g => use.includes(+g[1].id.split('-').pop()))]
// a solid: thickness wall (colour + shade), the face, its light, a thin rim
const solid = (d, c, { cls = 'wm-k', g = 0, dx = 0.45, dy = 0.55, sh = 0.3, rim = 0.22, n = 3, base } = {}) => {
  const o = []
  if (dx || dy) { const W = wall(base || d, dx, dy, n); o.push(P(W, { fill: c }, cls), P(W, { fill: SH, 'fill-opacity': sh }, cls)) }
  o.push(P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls))
  if (rim) o.push(S(d, SH, 0.4, { 'stroke-opacity': rim }, cls))
  return o
}
// a thick rounded tube along a path: wall, body, light
const tube = (d, c, w, { cls = 'wm-k', g = 2, dx = 0.3, dy = 0.4, sh = 0.3 } = {}) => [S(mv(d, dx, dy), c, w, {}, cls), S(mv(d, dx, dy), SH, w, { 'stroke-opacity': sh }, cls), S(d, c, w, {}, cls), S(d, u(g), w, {}, cls)]
// Roles: roses + bow c1, paper c2, leaves c3. Motion: whole wm-k (sway at the foot), bow wm-a (sway at 12,16.5).
const SH = v('shadow', '#61111B'), SN = v('shine', '#FFFFFF')
const C1 = v('c1', '#D7263D'), C2 = v('c2', '#F6E7D7'), C3 = v('c3', '#3E8E4F')
// place a unit (r = 3) drawing at cx, cy scaled to r
const tf = (d, cx, cy, r) => d.replace(/-?\d+(\.\d+)?\s+-?\d+(\.\d+)?/g, m => { const [x, y] = m.split(/\s+/).map(Number); return q(cx + x * r / 3, cy + y * r / 3) })
const leaf = (bx, by, deg, L, w) => {
  const a = deg * Math.PI / 180, dx = Math.cos(a), dy = Math.sin(a), nx = -dy, ny = dx
  const p = (s, t) => q(bx + dx * s + nx * t, by + dy * s + ny * t)
  return [`M${p(0, 0)}C${p(L * 0.25, w * 1.3)} ${p(L * 0.7, w * 1.1)} ${p(L, 0)}C${p(L * 0.7, -w * 1.1)} ${p(L * 0.25, -w * 1.3)} ${p(0, 0)}Z`, `M${p(L * 0.15, 0)}L${p(L * 0.8, 0)}`]
}
const rose = (out, cx, cy, r) => {
  out.push(...solid(ell(cx, cy, r), C1, { dx: 0.35, dy: 0.45, n: 2, rim: 0.4 }))
  out.push(P(ell(cx + 0.1 * r, cy - 0.05 * r, 0.42 * r, 0.36 * r), { fill: SH, 'fill-opacity': 0.25 }))
  out.push(S(tf('M0.2 -0.6C1 -0.6 1.1 0.5 0.2 0.6C-0.8 0.7 -1.1 -0.6 -0.3 -1.15', cx, cy, r), SH, 0.38, { 'stroke-opacity': 0.55 }))
  out.push(S(tf('M-2.1 -0.3C-1.9 1.7 1.3 2.4 2.2 0.3', cx, cy, r), SH, 0.38, { 'stroke-opacity': 0.4 }))
  out.push(S(tf('M-1.2 -2.1C0 -2.6 1.5 -2.2 2 -0.9', cx, cy, r), SH, 0.36, { 'stroke-opacity': 0.3 }))
  out.push(S(tf('M-2.2 -0.9C-1.9 -1.9 -1 -2.5 -0.2 -2.5', cx, cy, r), SN, 0.45, { 'stroke-opacity': 0.6 }, 'wm-shine'))
}
export default function render() {
  const out = [GR(0, 1), ...ground(12.2, 21.5, 5.5, 1)]
  // leaves behind the roses
  for (const [bx, by, deg, L, w] of [[9.2, 6.6, -140, 5.2, 1.15], [14.8, 6.6, -40, 5.2, 1.15], [6.2, 11.2, 190, 4.3, 1.05], [17.8, 11.2, -10, 4.3, 1.05], [12, 11.4, -90, 3.8, 1.05]]) {
    const [d, mid] = leaf(bx, by, deg, L, w)
    out.push(...solid(d, C3, { g: 1, dx: 0.25, dy: 0.3, n: 1, rim: 0.3 }), S(mid, SH, 0.3, { 'stroke-opacity': 0.3 }))
  }
  // three roses: top first, the lower two in front
  rose(out, 12, 5.3, 3.05)
  rose(out, 7.7, 9.3, 3.05)
  rose(out, 16.3, 9.3, 3.05)
  // the paper cone
  const CONE = 'M4.8 11.3Q12 13 19.2 11.3L13.4 20.5Q12 21.7 10.6 20.5Z'
  out.push(...solid(CONE, C2, { g: 1, dx: 0.4, dy: 0.45, n: 2, sh: 0.35, rim: 0.45 }))
  out.push(P('M12 12.4L19.2 11.3L13.4 20.5Q12.7 21.1 12 21.2Z', { fill: SH, 'fill-opacity': 0.1 }))
  out.push(S('M12 12.6V20.6', SH, 0.3, { 'stroke-opacity': 0.2 }))
  out.push(S('M5.8 12.2L10.8 19.6', SN, 0.5, { 'stroke-opacity': 0.7 }, 'wm-shine'))
  // the bow
  const LP = 'M12 15.9C10.7 14.2 8.3 14.1 8.4 15.8C8.5 17.4 10.6 17 12 15.9Z'
  const LPR = 'M12 15.9C13.3 14.2 15.7 14.1 15.6 15.8C15.5 17.4 13.4 17 12 15.9Z'
  for (const d of ['M11.6 16.2L10.2 19.1L11.1 18.9L11.5 19.6L12.3 16.4Z', 'M12.4 16.2L13.8 19.1L12.9 18.9L12.5 19.6L11.7 16.4Z', LP, LPR]) out.push(...solid(d, C1, { cls: 'wm-a', g: 0, dx: 0.2, dy: 0.25, n: 1, rim: 0.4 }))
  out.push(...solid(ell(12, 15.9, 0.85), C1, { cls: 'wm-a', dx: 0.15, dy: 0.2, n: 1, rim: 0.4 }))
  out.push(S('M9.2 15.4Q9.6 14.9 10.3 15', SN, 0.35, { 'stroke-opacity': 0.7 }, 'wm-a'))
  return out
}
