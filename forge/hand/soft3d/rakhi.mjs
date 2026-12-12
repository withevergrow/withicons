// forge/hand/soft3d/rakhi.mjs — a rakhi: a round flower medallion (eight orange petals, a gold ring, a pink jewel) on a red thread with gold beads and a red tassel tuft at each end (roles: gold c1, thread c2, jewel c3, petals c4). Motion: jewel wm-s.
const N = 'rakhi'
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
const GOLD = v('c1', '#F7B928'), RED = v('c2', '#D9303A'), GEM = v('c3', '#E91E63'), PETAL = v('c4', '#FF7A45')
const CX = 12, CY = 11.2
const p = (deg, r) => pt(pol(CX, CY, deg, r))
const petal = a => `M${p(a - 20, 2.6)}C${p(a - 30, 5)} ${p(a - 14, 6.8)} ${p(a, 6.8)}C${p(a + 14, 6.8)} ${p(a + 30, 5)} ${p(a + 20, 2.6)}Z`
const THREAD = 'M2.4 11.8C6.4 11.2 17.6 11.2 21.6 11.8'
// short tassel tufts at both thread ends
const TUFT = x => `M${f(x)} 11.9C${f(x - 1.3)} 13 ${f(x - 1.1)} 15 ${f(x)} 15.6C${f(x + 1.1)} 15 ${f(x + 1.3)} 13 ${f(x)} 11.9Z`
export default function render() {
  const n = [GRADS(), ...GROUND(12, 21.2, 6.4, 0.8)]
  // the thread with its two hanging tails and gold tassel beads
  n.push(...TUBE(THREAD, RED, 1.3, 'wm-k'))
  for (const x of [2.2, 21.8]) n.push(...FACE(TUFT(x), RED, 0, 'wm-k', 0.4), S(`M${f(x)} 12.8V14.8`, SH, 0.4, 0.3, 'wm-k'))
  for (const [x, y, r] of [[2.2, 11.8, 1.05], [21.8, 11.8, 1.05], [5.1, 11.45, 0.8], [18.9, 11.45, 0.8]]) n.push(...FACE(dot(x, y, r), GOLD, 1, 'wm-k', 0.4))
  // eight petals round the medallion
  const petals = [0, 45, 90, 135, 180, 225, 270, 315].map(a => petal(a - 90))
  n.push(F(off(petals.join(''), 0.3, 0.5), SH, 0.25, 'wm-k'))
  for (const d of petals) n.push(...FACE(d, PETAL, 0, 'wm-k', 0.35))
  for (const a of [0, 45, 90, 135, 180, 225, 270, 315]) n.push(S(`M${p(a - 90, 3.6)}L${p(a - 90, 5.6)}`, SH, 0.45, 0.25, 'wm-k'))
  // gold ring and the jewel
  n.push(...WALL(dot(CX, CY, 3.3), 0.25, 0.45, GOLD, 'wm-k', 0.3), ...FACE(dot(CX, CY, 3.3), GOLD, 1, 'wm-k', 0.45))
  n.push(...FACE(dot(CX, CY, 1.95), GEM, 1, 'wm-s', 0.45))
  n.push(F(dot(CX - 0.6, CY - 0.65, 0.5), SN, 0.85, 'wm-shine'))
  n.push(S(`M${p(200, 2.8)}A2.8 2.8 0 0 1 ${p(260, 2.8)}`, SN, 0.5, 0.7, 'wm-shine'))
  return done(n)
}
