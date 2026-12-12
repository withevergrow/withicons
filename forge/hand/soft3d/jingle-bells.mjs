// forge/hand/soft3d/jingle-bells.mjs — two round gold sleigh bells, each with a top loop, a seam round the middle and a dark sound slot, hung on red ribbon straps from a big red bow, with two gold twinkles (roles: bells c1, ribbon c2). Motion: bells wm-a.
const N = 'jingle-bells'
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
const GOLD = v('c1', '#EDB430'), RED = v('c2', '#D7263D')
const R = 4.8
const sparkle = (x, y, r) => `M${f(x)} ${f(y - r)}Q${f(x)} ${f(y)} ${f(x + r)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y + r)}Q${f(x)} ${f(y)} ${f(x - r)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y - r)}Z`
function bell(x, y) {
  const n = []
  // hanging loop on top
  n.push(...TUBE(ell(x, y - R - 0.5, 0.95, 0.95), GOLD, 0.75, 'wm-a'))
  // the round bell, its band and the dark sound slit with round ends
  n.push(F(dot(x + 0.35, y + 0.55, R), SH, 0.3, 'wm-a'), ...FACE(dot(x, y, R), GOLD, 1, 'wm-a', 0.45))
  // the seam round the middle and the sound slot: one straight dark capsule low on the bell, a lit lip under it
  n.push(S(`M${f(x - R + 0.3)} ${f(y - 0.2)}Q${f(x)} ${f(y + 0.5)} ${f(x + R - 0.3)} ${f(y - 0.2)}`, SH, 0.5, 0.3, 'wm-a'))
  n.push(S(`M${f(x - R + 0.4)} ${f(y + 0.35)}Q${f(x)} ${f(y + 1.05)} ${f(x + R - 0.4)} ${f(y + 0.35)}`, SN, 0.45, 0.5, 'wm-shine'))
  n.push(S(`M${f(x - 2.6)} ${f(y + 2.4)}H${f(x + 2.6)}`, SH, 1.25, 0.85, 'wm-a'))
  n.push(S(`M${f(x - 2.2)} ${f(y + 3.35)}H${f(x + 2.2)}`, SN, 0.45, 0.55, 'wm-shine'))
  n.push(F(ell(x - 1.7, y - 2.2, 1.2, 0.75), SN, 0.7, 'wm-shine'))
  return n
}
const BOW = ['M12 5.2C9.4 1.6 5.4 2 5.8 4.9C6.2 7.3 9.6 7 12 5.2Z', 'M12 5.2C14.6 1.6 18.6 2 18.2 4.9C17.8 7.3 14.4 7 12 5.2Z']
export default function render() {
  const n = [GRADS(), ...GROUND(12, 22, 9, 0.9)]
  // ribbon straps from the bow down to each bell
  n.push(...TUBE('M11.2 6.2L7.6 10.2', RED, 1.2, 'wm-k'), ...TUBE('M12.8 6.2L16.4 10.6', RED, 1.2, 'wm-k'))
  n.push(...bell(7.6, 15.5), ...bell(16.4, 15.9))
  // the bow
  for (const d of BOW) n.push(...WALL(d, 0.2, 0.4, RED, 'wm-k', 0.3), ...FACE(d, RED, 1, 'wm-k', 0.4))
  n.push(S('M7 4.2C7.8 3.2 9.2 3.4 10.2 4.4', SN, 0.5, 0.6, 'wm-shine'))
  n.push(...FACE(dot(12, 5.3, 1.45), RED, 1, 'wm-k', 0.45))
  // twinkles
  n.push(F(sparkle(2.6, 9.2, 1.3) + sparkle(21.4, 8.8, 1.1), GOLD, 1, 'wm-deco'), S(sparkle(2.6, 9.2, 1.3) + sparkle(21.4, 8.8, 1.1), SH, 0.3, 0.3, 'wm-deco'))
  return done(n)
}
