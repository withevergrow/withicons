// forge/hand/soft3d/candy.mjs — a wrapped sweet: a round glossy pink candy with diagonal white stripes, pinched at both
// sides into twisted, pleated wrapper tails that fan out. Replaces the green twisted blob without wrapper ends.
// Roles (strawberry-wrap palette): candy c1, wrapper c2, stripes c3. Motion: the whole sweet wm-k (rocks).
const N = 'candy'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
// a polygon (points), wound like ell() so overlapping pieces in one d union under nonzero
const poly = (pts, w = -1) => { const a = pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0)
  const q = a * w < 0 ? [...pts].reverse() : pts; return 'M' + q.map(p => `${f(p[0])} ${f(p[1])}`).join('L') + 'Z' }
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
const solid = (d, c, cls, g = 0, dx, dy) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': 0.28 }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
const C1 = v('c1', '#E8436B'), C2 = v('c2', '#FFC2D0'), C3 = v('c3', '#F7F2F4')
const CX = 12, CY = 11.6, R = 5.1
// keep the part of a polygon on the side n.p <= c (Sutherland-Hodgman)
const clip = (pts, n, c) => {
  const out = [], s = p => n[0] * p[0] + n[1] * p[1] - c
  pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length], sa = s(a), sb = s(b)
    if (sa <= 0) out.push(a)
    if ((sa <= 0) !== (sb <= 0)) { const t = sa / (sa - sb); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]) } })
  return out
}
const circ = Array.from({ length: 48 }, (_, i) => [CX + R * Math.cos(i * Math.PI / 24), CY + R * Math.sin(i * Math.PI / 24)])
const ND = [Math.cos(-35 * Math.PI / 180), Math.sin(-35 * Math.PI / 180)], C0 = ND[0] * CX + ND[1] * CY
const stripe = (o, w) => clip(clip(circ, ND, C0 + o + w / 2), [-ND[0], -ND[1]], -(C0 + o - w / 2))
// a wrapper tail: pinched at the candy, fanning out to a pleated end; s = -1 left, 1 right
const tail = s => {
  const x = (k) => f(CX + s * k)
  return `M${x(R - 0.6)} ${f(CY - 1.1)}C${x(R + 1.2)} ${f(CY - 1.0)} ${x(R + 2.4)} ${f(CY - 4.6)} ${x(R + 4.1)} ${f(CY - 5.2)}` +
    `C${x(R + 4.9)} ${f(CY - 3.6)} ${x(R + 4.3)} ${f(CY - 2.4)} ${x(R + 5.1)} ${f(CY - 1.3)}C${x(R + 4.5)} ${f(CY - 0.4)} ${x(R + 4.5)} ${f(CY + 0.4)} ${x(R + 5.1)} ${f(CY + 1.3)}` +
    `C${x(R + 4.3)} ${f(CY + 2.4)} ${x(R + 4.9)} ${f(CY + 3.6)} ${x(R + 4.1)} ${f(CY + 5.2)}C${x(R + 2.4)} ${f(CY + 4.6)} ${x(R + 1.2)} ${f(CY + 1.0)} ${x(R - 0.6)} ${f(CY + 1.1)}Z`
}
export default function render() {
  const out = [['defs', {}, [
    ...GR(1),
    ['radialGradient', { id: id(0), cx: 0.33, cy: 0.27, r: 0.85 }, [stop(0, SN, 0.6), stop(0.32, SN, 0.08), stop(0.64, SH, 0), stop(1, SH, 0.36)]],
  ]], ...ground(12.3, 21.2, 9.4)]
  for (const s of [-1, 1]) {
    out.push(...solid(tail(s), C2, 'wm-k', 1, 0.35, 0.45))
    // pleats running from the pinch out to the fan
    const x = k => f(CX + s * k)
    out.push(S(`M${x(R + 0.9)} ${f(CY - 0.3)}L${x(R + 3.6)} ${f(CY - 3.4)}M${x(R + 1.1)} ${f(CY + 0.1)}L${x(R + 4.2)} ${f(CY + 0.1)}M${x(R + 0.9)} ${f(CY + 0.5)}L${x(R + 3.6)} ${f(CY + 3.6)}`,
      SH, 0.45, { 'stroke-opacity': 0.25 }, 'wm-k'))
    // the twisted pinch
    out.push(P(ell(CX + s * (R + 0.35), CY, 0.85, 1.35), { fill: C2 }, 'wm-k'), P(ell(CX + s * (R + 0.35), CY, 0.85, 1.35), { fill: SH, 'fill-opacity': 0.22 }, 'wm-k'))
  }
  // the candy ball, its stripes, its light
  out.push(P(ell(CX + 0.35, CY + 0.45, R), { fill: SH, 'fill-opacity': 0.3 }, 'wm-k'))
  out.push(P(ell(CX, CY, R), { fill: C1 }, 'wm-k'))
  out.push(P([-2.9, 0, 2.9].map(o => poly(stripe(o, 1.25))).join(''), { fill: C3 }, 'wm-k'))
  out.push(P(ell(CX, CY, R), { fill: u(0) }, 'wm-k'))
  out.push(S('M7.9 12.1A4.1 4.1 0 0 1 10.6 8', SN, 0.9, { 'stroke-opacity': 0.8 }, 'wm-shine'))
  out.push(P(ell(11.9, 7.75, 0.45), { fill: SN, 'fill-opacity': 0.85 }, 'wm-shine'))
  return out
}
