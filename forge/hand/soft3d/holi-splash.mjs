// forge/hand/soft3d/holi-splash.mjs — a burst of Holi colour: three puffy powder clouds in pink, yellow and cyan bursting together, with round drops of colour flying out (roles: puffs c1 c2 c3, drops c1-c4). Motion: puffs wm-a, drops wm-s.
const N = 'holi-splash'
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
const PINK = v('c1', '#EC3F86'), YEL = v('c2', '#FFC928'), CYAN = v('c3', '#22B8D6'), GREEN = v('c4', '#6CC04A')
// one powder puff: a union of round lobes, as a single outline
const puff = (lobes, dx = 0, dy = 0) => lobes.map(([x, y, r]) => dot(x + dx, y + dy, r)).join('')
const PUFFS = [
  [CYAN, [[11.8, 15.6, 3.3], [8.6, 16.6, 2.3], [15, 16.4, 2.4], [12.4, 12.8, 2]], [11.2, 14.4]],
  [YEL, [[15.8, 10, 3.2], [18.4, 8.2, 2.2], [18.6, 12, 2.1], [14.8, 7.4, 2]], [15, 8.6]],
  [PINK, [[8.4, 9.4, 3.4], [5.8, 11.4, 2.2], [10.6, 6.6, 2.4], [11.4, 10.8, 2.5], [6.6, 6.8, 1.8]], [7.6, 7.8]],
]
const DROPS = [[3.2, 3.6, 1, GREEN], [20.8, 3.8, 1.1, PINK], [21.4, 16.6, 0.9, GREEN], [3.4, 17.4, 1, YEL], [18, 2.2, 0.6, CYAN], [5.4, 20.4, 0.7, PINK], [18.8, 20.2, 0.75, YEL], [1.9, 9.4, 0.55, CYAN]]
export default function render() {
  const n = [GRADS()]
  for (const [col, lobes, [hx, hy]] of PUFFS) {
    // one cloud of round lobes: a soft wall, an outline under the fill (inner arcs get covered), the fill, a dome per lobe
    const w = puff(lobes, 0.3, 0.55), d = puff(lobes)
    n.push(F(w, col, 1, 'wm-a'), F(w, SH, 0.3, 'wm-a'), S(d, SH, 0.5, 0.4, 'wm-a'), F(d, col, 1, 'wm-a'))
    for (const [x, y, r] of lobes) n.push(F(dot(x, y, r), url(1), 1, 'wm-a'))
    n.push(S(`M${f(hx - 1.4)} ${f(hy + 0.9)}C${f(hx - 1.2)} ${f(hy - 0.3)} ${f(hx - 0.4)} ${f(hy - 1)} ${f(hx + 0.8)} ${f(hy - 1.2)}`, SN, 0.6, 0.65, 'wm-shine'))
  }
  // flying powder drops
  for (const [x, y, r, col] of DROPS) n.push(...FACE(dot(x, y, r), col, 1, 'wm-s', 0.3))
  return done(n)
}
