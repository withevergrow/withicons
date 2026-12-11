// forge/hand/soft3d/circuit-board.mjs — a green printed circuit board with a pale bezel, a dark chip pad and bright gold traces ending in round solder pads, so it holds on white and on a dark page. Roles: board c1, traces and pads c2, bezel c3, chip c4. Motion: traces wm-a.
const N = 'circuit-board'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, c, w, o, cls, x = {}) => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(o < 1 ? { 'stroke-opacity': o } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...x }, cls)
const F = (d, c, o, cls, x = {}) => P(d, { fill: c, ...(o < 1 ? { 'fill-opacity': o } : {}), ...x }, cls)
const ell = (x, y, rx, ry) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const dot = (x, y, r) => ell(x, y, r, r)
// move an absolute path (M L H V C S Q T A Z) by dx, dy
function off(d, dx = 0, dy = 0) {
  const out = []
  for (const [, c, a] of d.matchAll(/([MLHVCSQTAZ])([^MLHVCSQTAZ]*)/g)) {
    const n = (a.match(/-?\d*\.?\d+/g) || []).map(Number)
    out.push(c + n.map((x, i) => f(c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx))).join(' '))
  }
  return out.join('')
}
// a polygon with its corners rounded by r (quadratic corners)
function rpoly(pts, r) {
  const n = pts.length, out = []
  for (let i = 0; i < n; i++) {
    const p = pts[(i + n - 1) % n], c = pts[i], q = pts[(i + 1) % n]
    const rc = Array.isArray(r) ? r[i] : r
    const a = Math.hypot(c[0] - p[0], c[1] - p[1]), b = Math.hypot(q[0] - c[0], q[1] - c[1])
    const ra = Math.min(rc, a / 2), rb = Math.min(rc, b / 2)
    const s = [c[0] + (p[0] - c[0]) * ra / a, c[1] + (p[1] - c[1]) * ra / a]
    const e = [c[0] + (q[0] - c[0]) * rb / b, c[1] + (q[1] - c[1]) * rb / b]
    out.push(`${i ? 'L' : 'M'}${f(s[0])} ${f(s[1])}Q${f(c[0])} ${f(c[1])} ${f(e[0])} ${f(e[1])}`)
  }
  return out.join('') + 'Z'
}
const rr = (x, y, w, h, r) => rpoly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], r)
// the extruded wall: copies of the face stepping back to (vx, vy), one path
const sweep = (d, vx, vy, k = 4) => Array.from({ length: k }, (_, i) => off(d, vx * (i + 1) / k, vy * (i + 1) / k)).join('')
const WALL = (d, vx, vy, col, cls, dark = 0.3) => { const w = sweep(d, vx, vy); return [F(w, col, 1, cls), F(w, SH, dark, cls)] }
// the lit face: colour, the shared light, a thin contact rim so it holds on white and on a dark page
const FACE = (d, col, g, cls, rim = 0.4) => [F(d, col, 1, cls), F(d, url(g), 1, cls), ...(rim ? [S(d, SH, 0.5, rim, cls)] : [])]
// a round tube: contact shade, body, dark lower core, lit ridge
const TUBE = (d, col, w, cls, sh = 'wm-shadow') => [S(off(d, 0.3, 0.45), SH, w + 0.3, 0.2, sh), S(d, col, w, 1, cls), S(off(d, 0.22, 0.32), SH, w * 0.42, 0.2, cls), S(off(d, -0.2, -0.3), SN, w * 0.26, 0.6, 'wm-shine')]
const GROUND = (cx, cy, rx, ry = 1) => [1, 0.78, 0.56].map((k, i) => F(ell(cx, cy, rx * k, ry * k), SH, [0.06, 0.08, 0.11][i], 'wm-shadow'))
// 0 the object face light (corner to corner), 1 the soft dome
const GRADS = () => ['defs', {}, [
  ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.2)]],
  ['radialGradient', { id: id(1), cx: 0.34, cy: 0.26, r: 0.92 }, [stop(0, SN, 0.58), stop(0.38, SN, 0.06), stop(0.7, SH, 0), stop(1, SH, 0.26)]],
]]
// drop the shared gradients this drawing does not use
const done = n => { const s = JSON.stringify(n.slice(1)); n[0][2] = n[0][2].filter(g => s.includes(`#${g[1].id})`)); return n }
const BOARD = v('c1', '#1F8A4C'), GOLD = v('c2', '#F2C94C'), BEZEL = v('c3', '#8FD3A6'), CHIP = v('c4', '#163A27')
const OUT = rr(2.4, 2.6, 19.2, 19, 3)
const IN = rr(3.8, 4, 16.4, 16.2, 2)
const TR = ['M11.8 7.6H17.4', 'M11.8 9.8H14.2L16.4 12H17.4', 'M7.4 12.2V17.4', 'M9.6 12.2V14L12 16.4H17.4']
const PADS = [[17.4, 7.6], [17.4, 12], [7.4, 17.4], [17.4, 16.4]]
export default function render() {
  const n = [GRADS(), ...GROUND(12, 22.2, 9.6, 0.8)]
  n.push(...WALL(OUT, 0.7, 0.7, BEZEL, 'wm-k', 0.3))
  n.push(...FACE(OUT, BEZEL, 0, 'wm-k', 0.4))
  n.push(...FACE(IN, BOARD, 0, 'wm-k', 0.35))
  n.push(S('M3.4 16.6V6.2Q3.4 3.6 6 3.6H17', SN, 0.6, 0.7, 'wm-shine'))
  // traces
  for (const d of TR) n.push(S(off(d, 0.15, 0.25), SH, 1.2, 0.3, 'wm-a'), S(d, GOLD, 1.15, 1, 'wm-a'))
  for (const [x, y] of PADS) { n.push(...FACE(dot(x, y, 1.15), GOLD, 1, 'wm-a', 0.3), F(dot(x, y, 0.4), CHIP, 1, 'wm-a')) }
  // chip pad
  const CH = rr(5.8, 5.8, 6, 6.4, 1)
  n.push(F(off(CH, 0.3, 0.4), SH, 0.3, 'wm-k'))
  n.push(...FACE(CH, CHIP, 0, 'wm-k', 0))
  n.push(S(CH, SN, 0.45, 0.35, 'wm-shine'))
  n.push(F(dot(7.3, 7.4, 0.55), GOLD, 1, 'wm-k'))
  return done(n)
}
