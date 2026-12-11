// forge/hand/soft3d/tornado.mjs — a storm-grey funnel cloud: one tapered body that swings down to a point, wrapped by curved bands, under a pale cloud lip, with debris flying at its sides. Roles: funnel c1, cloud lip c2, debris c3. Motion: lip wm-k, funnel wm-a (sways from the top), debris wm-deco.
const N = 'tornado'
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
const C1 = v('c1', '#7E8CA4'), C2 = v('c2', '#B7C3D5'), C3 = v('c3', '#5E6B84')
const BODY = 'M2.6 4.8C2.6 7.2 6 9.6 7.7 12.2C9 14.4 10 17.2 10.5 20C10.7 21.3 11.8 21.4 12.2 20.3C13.2 17.4 14.6 14.6 16.6 12C18.4 9.6 21.4 7.2 21.4 4.8Z'
const LIP = ell(12, 4.6, 9.4, 2.1)
const BANDS = ['M3.6 7.4Q12 11.4 20.4 7.4', 'M6.5 10.9Q12 13.9 17.5 10.9', 'M8.7 14.4Q12.2 16.6 15.6 14.4', 'M9.9 17.6Q11.6 18.8 13.4 17.6']
export default function render() {
  const n = [GRADS(), ...GROUND(11.6, 22.1, 5.2, 0.75)]
  n.push(F(off(BODY, 0.35, 0.4), SH, 0.18, 'wm-shadow'))
  n.push(...FACE(BODY, C1, 0, 'wm-a', 0.4))
  for (const d of BANDS) { n.push(S(d, SH, 0.9, 0.32, 'wm-a'), S(off(d, 0, 0.75), SN, 0.55, 0.45, 'wm-shine')) }
  n.push(S('M4.2 6.6C5.4 8.4 7.4 10 8.5 11.8', SN, 0.6, 0.55, 'wm-shine'))
  // cloud lip
  n.push(...FACE(LIP, C2, 1, 'wm-k', 0.35))
  n.push(S('M5 3.6Q8.4 2.6 12 2.6', SN, 0.6, 0.85, 'wm-shine'))
  // debris
  for (const [x, y, r] of [[3.8, 13.6, 0.95], [5.6, 17.6, 0.7], [19.8, 14.4, 1], [17.8, 18.4, 0.7]]) n.push(...FACE(rpoly([[x, y - r], [x + r, y], [x, y + r], [x - r, y]], 0.3), C3, 0, 'wm-deco', 0.3))
  return done(n)
}
