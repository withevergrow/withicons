// forge/hand/soft3d/fan.mjs — a desk fan face-on: a round guard cage with a rim and a middle ring over a dark dish, three broad swept blue blades on a hub, a neck and a weighted base (roles: body c1, blades c2, metal c3).
const N = 'fan'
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
const BODYC = v('c1', '#D6E0EA'), BLADE = v('c2', '#5FB2E6'), METAL = v('c3', '#8A94A3')
const CX = 12, CY = 10.5, R = 7.6
const p = (deg, r) => pt(pol(CX, CY, deg, r))
// one swept blade: narrow at the hub, a broad rounded paddle at the rim, leaning clockwise
const blade = a => `M${p(a - 24, 1.4)}C${p(a - 44, 3.6)} ${p(a - 40, 6.7)} ${p(a - 14, 6.8)}C${p(a + 4, 6.9)} ${p(a + 16, 5.8)} ${p(a + 12, 4.2)}C${p(a + 10, 3)} ${p(a + 18, 1.8)} ${p(a + 26, 1.4)}Z`
const BASE = 'M6.4 21.1C6.4 19.9 8.2 19 12 19C15.8 19 17.6 19.9 17.6 21.1C17.6 21.6 17 21.9 16.2 21.9H7.8C7 21.9 6.4 21.6 6.4 21.1Z'
export default function render() {
  const n = [GRADS(), ...GROUND(12, 22.3, 7.6, 0.9)]
  // stand: neck and weighted base
  n.push(...TUBE(`M12 ${CY + R - 0.5}V19.6`, METAL, 2, 'wm-k'))
  n.push(...WALL(BASE, 0.3, 0.5, BODYC, 'wm-k', 0.32), ...FACE(BASE, BODYC, 0, 'wm-k', 0.45))
  // the back of the cage: a dark dish so the blades read on white and on a dark page
  n.push(F(dot(CX + 0.35, CY + 0.5, R), SH, 0.22, 'wm-shadow'))
  n.push(F(dot(CX, CY, R - 0.4), BODYC, 1, 'wm-k'), F(dot(CX, CY, R - 0.4), SH, 0.42, 'wm-k'))
  n.push(F(dot(CX, CY, R - 0.4), url(1), 1, 'wm-k'))
  // three blades and the hub (spin together)
  for (const a of [-90, 30, 150]) {
    const d = blade(a)
    n.push(F(off(d, 0.25, 0.35), SH, 0.3, 'wm-a'), ...FACE(d, BLADE, 0, 'wm-a', 0.35))
    n.push(S(`M${p(a - 30, 3.2)}C${p(a - 32, 4.6)} ${p(a - 28, 5.6)} ${p(a - 16, 5.8)}`, SN, 0.55, 0.65, 'wm-shine'))
  }
  n.push(...FACE(dot(CX, CY, 1.6), METAL, 1, 'wm-a', 0.45))
  // the guard: one thin middle ring and the round outer rim
  n.push(S(ell(CX, CY, 4.5, 4.5), BODYC, 0.5, 0.8, 'wm-k'))
  n.push(...TUBE(ell(CX, CY, R - 0.4, R - 0.4), BODYC, 1.3, 'wm-k'))
  n.push(S(ell(CX, CY, R + 0.32, R + 0.32), SH, 0.45, 0.35, 'wm-k'))
  return done(n)
}
