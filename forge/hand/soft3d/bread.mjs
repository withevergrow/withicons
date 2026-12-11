// forge/hand/soft3d/bread.mjs — a golden sandwich loaf seen three-quarter: the soft pale crumb of the cut end facing
// the viewer, the domed crust running back to the right with three diagonal score cuts. Replaces the orange soap-like
// lump with dashes. Roles (golden-crust palette): crust c1, crumb c2, deep crust c3, score highlights c4.
// Motion: the loaf wm-k (proves and rises from its base).
const N = 'bread'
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
const C1 = v('c1', '#D9984A'), C2 = v('c2', '#F6E2B8'), C3 = v('c3', '#A8642A'), C4 = v('c4', '#FFF4DC')
// the loaf's cross-section: a straight-sided tin base under a mushroom dome
const FACE = (dx = 0, dy = 0) => mv('M3.4 19.6V12.6C3.4 11.4 2.6 10.8 2.6 9.3C2.6 6.6 5.2 5 8 5C10.8 5 13.4 6.6 13.4 9.3C13.4 10.8 12.6 11.4 12.6 12.6V19.6Z', dx, dy)
const DX = 7.6, DY = -1.7
const q = (x, y) => `${f(x)} ${f(y)}`
export default function render() {
  const out = [['defs', {}, [
    ...GR(1),
    ['radialGradient', { id: id(2), cx: 0.4, cy: 0.35, r: 0.75 }, [stop(0, SN, 0.35), stop(0.6, SN, 0), stop(1, SH, 0.12)]],
  ]], ...ground(12.6, 21.3, 9.2)]
  // the crust body: the far section, joined to the near one along the dome top and the base
  const BODY = FACE(DX, DY) + poly([[7.1, 5.05], [7.1 + DX, 5.05 + DY], [12.6 + DX, 19.6 + DY], [12.6, 19.6], [3.4, 19.6]], 1)
    + poly([[12.6, 12.6], [13.4, 9.3], [13.4 + DX, 9.3 + DY], [12.6 + DX, 19.6 + DY], [12.6, 19.6]], 1)
  out.push(P(wall(BODY, 0.35, 0.45), { fill: C3 }, 'wm-k'), P(BODY, { fill: C1 }, 'wm-k'), P(BODY, { fill: u(1) }, 'wm-k'))
  // the side wall below the dome a touch darker, its top lip lit
  out.push(P(poly([[12.6, 12.6], [12.6 + DX, 12.6 + DY], [12.6 + DX, 19.6 + DY], [12.6, 19.6]]), { fill: SH, 'fill-opacity': 0.14 }, 'wm-k'))
  out.push(S(`M${q(13.1, 11.6)}L${q(13.1 + DX, 11.6 + DY)}`, C3, 0.6, { 'stroke-opacity': 0.55 }, 'wm-k'))
  // three diagonal score cuts across the dome: a dark slit, a pale torn edge
  for (const [x, y] of [[9.6, 5.1], [12.2, 4.55], [14.8, 4.0]]) {
    const a = `M${q(x, y)}C${q(x + 0.9, y + 0.5)} ${q(x + 1.5, y + 1.6)} ${q(x + 1.7, y + 2.9)}`
    out.push(S(mv(a, 0.3, 0.1), C4, 1.3, { 'stroke-opacity': 0.85 }, 'wm-k'), S(a, C3, 1.0, {}, 'wm-k'))
  }
  // the cut end: crust rim, then the crumb with a few pores
  out.push(P(FACE(), { fill: C3 }, 'wm-k'))
  const CRUMB = 'M4.25 18.8V12.75C4.25 11.5 3.45 10.95 3.45 9.4C3.45 7.2 5.6 5.85 8 5.85C10.4 5.85 12.55 7.2 12.55 9.4C12.55 10.95 11.75 11.5 11.75 12.75V18.8Z'
  out.push(P(CRUMB, { fill: C2 }, 'wm-k'), P(CRUMB, { fill: u(2) }, 'wm-k'))
  const pores = [[6, 9.4, 0.4], [9.4, 8.6, 0.32], [7.6, 12.2, 0.36], [10.2, 13.8, 0.3], [6.2, 15.6, 0.34], [9, 17, 0.3], [7.8, 10.1, 0.22]]
  out.push(P(pores.map(([x, y, r]) => ell(x, y, r, r * 0.8)).join(''), { fill: C1, 'fill-opacity': 0.55 }, 'wm-k'))
  // studio highlight on the crust dome and the crumb's lit rim
  out.push(S('M4.1 9.2C4.2 7.7 5.6 6.6 7.4 6.4', SN, 0.6, { 'stroke-opacity': 0.75 }, 'wm-shine'))
  return out
}
