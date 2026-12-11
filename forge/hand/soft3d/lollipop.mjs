// forge/hand/soft3d/lollipop.mjs — a lollipop held on a diagonal: a thick glossy red candy disc with a white spiral swirl on a cream stick running down to the lower left (roles: candy c1, swirl c2, stick c3, twinkle c4).
const N = 'lollipop'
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
// a rounded rectangle
const rr = (x, y, w, h, r) => { r = Math.min(r, w / 2, h / 2); return `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + r)} ${f(y)}Z` }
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
const pol = (cx, cy, deg, r) => [f(cx + r * Math.cos(deg * Math.PI / 180)), f(cy + r * Math.sin(deg * Math.PI / 180))]
const pt = p => `${p[0]} ${p[1]}`
const CANDY = v('c1', '#EC3F5C'), SWIRL = v('c2', '#FFF6F8'), STICK = v('c3', '#F2E6D0'), SPARK = v('c4', '#FFC93C')
const CX = 14.2, CY = 9.8, R = 6.8
const sparkle = (x, y, r) => `M${f(x)} ${f(y - r)}Q${f(x)} ${f(y)} ${f(x + r)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y + r)}Q${f(x)} ${f(y)} ${f(x - r)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y - r)}Z`
// an Archimedean spiral from the centre to the rim, smoothed through Catmull-Rom into cubics
function spiral(turns, rMax, start) {
  const pts = []
  const steps = turns * 12
  for (let i = 0; i <= steps; i++) { const t = i / steps; pts.push(pol(CX, CY, start + t * turns * 360, 0.35 + t * (rMax - 0.35))) }
  let d = `M${pt(pts[0])}`
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], e = pts[Math.min(pts.length - 1, i + 2)]
    d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${pt(c)}`
  }
  return d
}
export default function render() {
  const n = [GRADS(), ...GROUND(11.5, 22, 7.4, 0.9)]
  // the white stick, outlined so it holds on white
  const STK = 'M3.6 20.4L10.8 13.2'
  n.push(S(STK, SH, 2.4, 0.35, 'wm-k'), ...TUBE(STK, STICK, 1.8, 'wm-k'))
  // thick candy disc
  const DISC = dot(CX, CY, R)
  n.push(...WALL(DISC, 0.5, 0.85, CANDY, 'wm-k', 0.35), ...FACE(DISC, CANDY, 1, 'wm-k', 0.45))
  // the white swirl
  const SW = spiral(2.6, R - 1.1, 200)
  n.push(S(off(SW, 0.12, 0.2), SH, 1.7, 0.18, 'wm-k'), S(SW, SWIRL, 1.5, 1, 'wm-k'))
  // glossy rim light and specular
  n.push(S(`M${pt(pol(CX, CY, 165, R - 0.6))}A${R - 0.6} ${R - 0.6} 0 0 1 ${pt(pol(CX, CY, 245, R - 0.6))}`, SN, 0.7, 0.7, 'wm-shine'))
  n.push(F(ell(CX - 3, CY - 3.4, 1.2, 0.7), SN, 0.75, 'wm-shine'))
  // twinkle
  n.push(F(sparkle(4.2, 5, 1.5), SPARK, 1, 'wm-deco'), S(sparkle(4.2, 5, 1.5), SH, 0.3, 0.3, 'wm-deco'))
  return done(n)
}
