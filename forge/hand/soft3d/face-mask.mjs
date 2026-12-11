// forge/hand/soft3d/face-mask.mjs — a front-on light-blue pleated surgical mask: puffy rounded body with three folded pleats, bound side seams and two white elastic ear loops (roles: mask c1, loops c2, seams c3).
const N = 'face-mask'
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
const MASK = v('c1', '#8EC5E8'), LOOP = v('c2', '#F4F8FC'), BAND = v('c3', '#3A86C8')
const BODY = 'M6.4 7.2C9.6 6 14.4 6 17.6 7.2Q19.2 7.8 19.2 9.4V14.4Q19.2 15.9 17.8 16.5C14.4 18.1 9.6 18.1 6.2 16.5Q4.8 15.9 4.8 14.4V9.4Q4.8 7.8 6.4 7.2Z'
const LOOPS = ['M5.4 8.6C0.9 8.2 0.9 15.6 5.4 15.2', 'M18.6 8.6C23.1 8.2 23.1 15.6 18.6 15.2']
const PLEATS = ['M5.3 10.3C9.4 9.1 14.6 9.1 18.7 10.3', 'M5.3 12.5C9.4 11.4 14.6 11.4 18.7 12.5', 'M5.3 14.7C9.4 13.8 14.6 13.8 18.7 14.7']
export default function render() {
  const n = [GRADS(), ...GROUND(12, 21.2, 8.2, 1.1)]
  // ear loops behind the mask: dark outline, then the white elastic
  for (const d of LOOPS) n.push(S(d, SH, 1.6, 0.45, 'wm-k'), ...TUBE(d, LOOP, 1, 'wm-k'))
  // padded body
  n.push(...WALL(BODY, 0.35, 0.75, MASK, 'wm-k', 0.3), ...FACE(BODY, MASK, 0, 'wm-k', 0.45))
  // pleats: a shaded fold line with a lit crest just under it
  for (const d of PLEATS) n.push(S(d, SH, 0.75, 0.3, 'wm-k'), S(off(d, 0, 0.55), SN, 0.55, 0.6, 'wm-shine'))
  // bound side seams
  n.push(S('M5.7 8.4V15.3', BAND, 1, 0.9, 'wm-k'), S('M18.3 8.4V15.3', BAND, 1, 0.9, 'wm-k'))
  // nose wire and the top highlight
  n.push(S('M9.6 7.4C11.2 7 12.8 7 14.4 7.4', SN, 0.7, 0.8, 'wm-shine'))
  return done(n)
}
