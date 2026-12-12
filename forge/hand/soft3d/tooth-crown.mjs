// forge/hand/soft3d/tooth-crown.mjs — a molar in front view: a glossy gold crown cap with two cusps sits on a white two-rooted tooth, separated from it by a clear gap and a darker lip band, so cap and tooth read apart at 24px. Roles: crown c1, tooth c2. Motion: crown wm-a.
const N = 'tooth-crown'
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
const GOLD = v('c1', '#F2B63C'), WHITE = v('c2', '#F3F5F9')
const ROOT = 'M6.3 12.2H17.7Q18.5 12.2 18.4 13C18.2 15.2 17.7 17.1 17 19L16.5 20.4Q16 21.6 15.1 21Q14.7 20.7 14.5 19.9L13.8 17.4Q13.4 16.2 12 16.2Q10.6 16.2 10.2 17.4L9.5 19.9Q9.3 20.7 8.9 21Q8 21.6 7.5 20.4L7 19C6.3 17.1 5.8 15.2 5.6 13Q5.5 12.2 6.3 12.2Z'
const CROWN = 'M4.8 9.5V7.2C4.8 4.3 6.3 2.6 8.6 2.6C10 2.6 10.8 3.5 12 3.5C13.2 3.5 14 2.6 15.4 2.6C17.7 2.6 19.2 4.3 19.2 7.2V9.5Q19.2 10.8 17.9 10.8H6.1Q4.8 10.8 4.8 9.5Z'
const LIP = 'M4.8 8.7H19.2V9.5Q19.2 10.8 17.9 10.8H6.1Q4.8 10.8 4.8 9.5Z'
export default function render() {
  const n = [GRADS(), ...GROUND(12, 22.2, 6.6, 0.8)]
  // tooth
  n.push(F(off(ROOT, 0.3, 0.4), SH, 0.16, 'wm-k'))
  n.push(...FACE(ROOT, WHITE, 1, 'wm-k', 0.45))
  n.push(S('M7.1 13.6C7.3 15.3 7.7 16.9 8.3 18.6', SN, 0.7, 0.9, 'wm-shine'))
  n.push(S('M16.8 13.6C16.6 15.4 16.2 17 15.7 18.4', SH, 0.6, 0.14, 'wm-k'))
  // crown cap
  n.push(F(off(CROWN, 0.3, 0.45), SH, 0.22, 'wm-a'))
  n.push(...FACE(CROWN, GOLD, 1, 'wm-a', 0.35))
  n.push(F(LIP, SH, 0.2, 'wm-a'))
  n.push(S('M5.9 8.7H18.1', SN, 0.45, 0.55, 'wm-shine'))
  n.push(S('M12 4.1Q11.7 5.6 12.5 6.8', SH, 0.6, 0.25, 'wm-a'))
  n.push(S('M6.3 7.6V7.2C6.3 5.3 7.2 4.1 8.7 4.1', SN, 0.75, 0.8, 'wm-shine'))
  n.push(F(dot(16.4, 5.2, 0.55), SN, 0.8, 'wm-shine'))
  return done(n)
}
