// forge/hand/soft3d/baseball.mjs — a round white baseball with two mirrored red seams and their V stitches, a soft studio
// shade toward the lower right and a crisp highlight. Replaces the blue lumpy blob.
// Roles: leather c1, seams c2. Motion: ball wm-k (spins about its centre), seams wm-k.
const N = 'baseball'
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const f = n => +(+n).toFixed(2)
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
// move an absolute path; wall() stacks a few moved copies into the body's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.35 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// face light from the upper left (0), a diagonal tone (1)
const GR = (...k) => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.5), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
].filter((_, i) => !k.length || k.includes(i))
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls, g = 0, extra = {}) => [P(wall(d), { fill: c, ...extra }, cls), P(wall(d), { fill: SH, 'fill-opacity': 0.28, ...extra }, cls), P(d, { fill: c, ...extra }, cls), P(d, { fill: u(g), ...extra }, cls)]
const C1 = v('c1', '#F4F1E8'), C2 = v('c2', '#D7263D')
const CX = 12, CY = 11.6, R = 9
// one cubic seam and its stitches (short ticks across it), mirrored for the other side
const bez = (p, t) => [0, 1].map(k => (1 - t) ** 3 * p[0][k] + 3 * (1 - t) ** 2 * t * p[1][k] + 3 * (1 - t) * t * t * p[2][k] + t ** 3 * p[3][k])
const seam = s => [[CX + s * -5.9, 4.8], [CX + s * -2.6, 8.5], [CX + s * -2.6, 14.7], [CX + s * -5.9, 18.4]]
export default function render() {
  const out = [['defs', {}, [
    ['radialGradient', { id: id(0), cx: 0.34, cy: 0.28, r: 0.85 }, [stop(0, SN, 0.7), stop(0.35, SN, 0.08), stop(0.66, SH, 0), stop(1, SH, 0.34)]]
  ]], ...ground(12.3, 21.6, 7.5)]
  out.push(P(ell(CX + 0.35, CY + 0.45, R), { fill: SH, 'fill-opacity': 0.3 }, 'wm-k'))
  out.push(P(ell(CX, CY, R), { fill: C1 }, 'wm-k'), P(ell(CX, CY, R), { fill: u(0) }, 'wm-k'))
  for (const s of [-1, 1]) {
    const p = seam(s)
    const d = `M${p[0].map(f).join(' ')}C${p.slice(1).flat().map(f).join(' ')}`
    out.push(S(d, C2, 0.75, { 'stroke-opacity': 0.9 }, 'wm-k'))
    for (let i = 1; i < 8; i++) {
      const t = i / 8, a = bez(p, t - 0.01), b = bez(p, t + 0.01), q = bez(p, t)
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), tx = dx / l, ty = dy / l, nx = -ty, ny = tx
      // a V: two short ticks leaning along the seam
      const k = 1.05, back = 0.45
      out.push(S(`M${f(q[0] + nx * k - tx * back)} ${f(q[1] + ny * k - ty * back)}L${f(q[0])} ${f(q[1])}L${f(q[0] - nx * k - tx * back)} ${f(q[1] - ny * k - ty * back)}`, C2, 0.7, {}, 'wm-k'))
    }
  }
  out.push(S('M5.2 9.2A7.6 7.6 0 0 1 9.4 4.4', SN, 0.9, { 'stroke-opacity': 0.8 }, 'wm-shine'))
  out.push(S('M19.6 14.6A8 8 0 0 1 15.4 19.4', SN, 0.4, { 'stroke-opacity': 0.35 }, 'wm-shine'))
  return out
}
