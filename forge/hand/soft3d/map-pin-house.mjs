// forge/hand/soft3d/map-pin-house.mjs: a glossy red teardrop map pin with a small raised white house (pitched roof, chimney, red door) on its round face; replaces the generated drawing whose house read as a dark blob at 24px.
// Roles: pin c1, house c2, door c1, shadow, shine. Motion: pin wm-k (float, bounce), house wm-a (pop), ground wm-shadow, shine wm-shine.
const N = 'map-pin-house'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#571614'), SN = v('shine', '#F5B0AE')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
// move an absolute path; wall() stacks moved copies into the lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQHVA])([^MLCQHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.4, dy = 0.6, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx, ry = 1.2) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(ry * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// 0 pillow light from the upper left, 1 diagonal tone, 2 glossy sphere
const GR = () => ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['radialGradient', { id: id(2), cx: 0.36, cy: 0.3, r: 0.8 }, [stop(0, SN, 0.7), stop(0.4, SN, 0.08), stop(0.66, SH, 0), stop(1, SH, 0.38)]],
]]
// a pillowy solid: shaded wall to the lower right, the face, its light, a faint rim
const solid = (d, c, cls = 'wm-k', g = 0, rim = 0.16, dx, dy) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': 0.32 }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls),
  ...(rim ? [P(d, { fill: 'none', stroke: SH, 'stroke-width': 0.35, 'stroke-opacity': rim, 'stroke-linejoin': 'round' }, cls)] : [])]
// a puffy tube along a centre line: wall, body, light
const tube = (d, c, w, cls = 'wm-k') => [S(mv(d, 0.25, 0.45), c, w, 1, cls), S(mv(d, 0.25, 0.45), SH, w, 0.34, cls), S(d, c, w, 1, cls), S(d, u(1), w, 1, cls)]
const C1 = v('c1', '#E53935'), C2 = v('c2', '#FFFFFF')
const PIN = 'M12 21.6C9.6 19.4 4.6 15 4.6 9.6A7.4 7.4 0 0 1 19.4 9.6C19.4 15 14.4 19.4 12 21.6Z'
const HOUSE = 'M12 5.3L16.6 9.3Q17 9.7 16.5 9.9H15.3V13.4Q15.3 14 14.7 14H9.3Q8.7 14 8.7 13.4V9.9H7.5Q7 9.7 7.4 9.3Z'
export default function render() {
  return [GR(), ...ground(12, 22, 3.6, 0.9),
    ...solid(PIN, C1, 'wm-k', 0, 0.2, 0.45, 0.6),
    // a soft recess on the face where the house sits
    P(ell(12.15, 9.95, 5.1), { fill: SH, 'fill-opacity': 0.16 }),
    // the house: chimney, then the raised house, then its red door
    ...solid(rr(13.9, 5.7, 1.3, 2.6, 0.3), C2, 'wm-a', 1, 0.25, 0.25, 0.35),
    ...solid(HOUSE, C2, 'wm-a', 1, 0.28, 0.3, 0.45),
    P(rr(10.95, 10.9, 2.1, 3.1, 0.55), { fill: C1 }, 'wm-a'), P(rr(10.95, 10.9, 2.1, 3.1, 0.55), { fill: SH, 'fill-opacity': 0.25 }, 'wm-a'),
    S('M6.6 7.4C7.3 5.6 8.8 4.3 10.6 3.9', SN, 0.85, 0.8, 'wm-shine')]
}
