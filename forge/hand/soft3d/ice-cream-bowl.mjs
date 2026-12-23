// forge/hand/soft3d/ice-cream-bowl.mjs: a glossy blue bowl with a thick rim holding three round scoops (pink and chocolate in front, vanilla on top) with a red cherry; each scoop is its own sphere with a soft melted lip at the rim, so they read as scoops, not mush.
// Roles: scoops c1 pink, c2 vanilla, c3 chocolate, bowl c4, cherry accent, stem ink, shadow, shine. Motion: bowl wm-k (jelly), scoops + cherry wm-a (sway about 12 13), ground wm-shadow, shine wm-shine.
const N = 'ice-cream-bowl'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#5E4046'), SN = v('shine', '#FCDCE3')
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
const C1 = v('c1', '#F7A8B8'), C2 = v('c2', '#FFF3D6'), C3 = v('c3', '#8B5A3C'), C4 = v('c4', '#7FC8E8'), AC = v('accent', '#E63946'), INK = v('ink', '#3A2418')
const BOWL = 'M3.6 13.6H20.4C20.4 17.9 16.7 20.6 12 20.6C7.3 20.6 3.6 17.9 3.6 13.6Z'
const RIM = rr(2.8, 12.4, 18.4, 2.2, 1.1)
// a scoop: a sphere whose lower edge melts into a wavy lip just above the rim
const scoop = (cx, cy, r, c) => {
  const y = 13, d = `M${f(cx - r)} ${f(cy)}A${r} ${r} 0 0 1 ${f(cx + r)} ${f(cy)}L${f(cx + r + 0.1)} ${y}`
    + `Q${f(cx + r * 0.6)} ${f(y + 0.9)} ${f(cx + r * 0.25)} ${y}Q${f(cx - r * 0.1)} ${f(y + 0.9)} ${f(cx - r * 0.45)} ${y}Q${f(cx - r * 0.8)} ${f(y + 0.9)} ${f(cx - r - 0.1)} ${y}Z`
  return [P(mv(d, 0.3, 0.45), { fill: SH, 'fill-opacity': 0.22 }, 'wm-a'), P(d, { fill: c }, 'wm-a'), P(d, { fill: u(2) }, 'wm-a'),
    P(d, { fill: 'none', stroke: SH, 'stroke-width': 0.35, 'stroke-opacity': 0.34, 'stroke-linejoin': 'round' }, 'wm-a')]
}
export default function render() {
  return [GR(), ...ground(12.2, 21.6, 8.2),
    // vanilla on top behind, then pink and chocolate in front
    ...scoop(12, 8.6, 3.6, C2),
    ...scoop(7.9, 11, 3.4, C1),
    ...scoop(16.1, 11, 3.4, C3),
    // a cherry on top of the vanilla scoop
    S('M12.8 4.6Q13.2 3.1 14.6 2.4', INK, 0.5, 0.85, 'wm-a'),
    ...solid(ell(12.4, 5.3, 1.35), AC, 'wm-a', 2, 0.2, 0.2, 0.3),
    // the bowl, then its rim in front of the scoops
    ...solid(BOWL, C4, 'wm-k', 0, 0.2, 0.45, 0.6),
    P(mv(RIM, 0.2, 0.6), { fill: SH, 'fill-opacity': 0.2 }),
    ...solid(RIM, C4, 'wm-k', 1, 0.22, 0.3, 0.4),
    // speculars: bowl side, rim, one on each front scoop
    S('M5.6 15.8C6.2 17.4 7.4 18.6 9 19.2', SN, 0.7, 0.6, 'wm-shine'),
    S('M3.8 13Q4.2 12.85 5 12.85H10', SN, 0.45, 0.7, 'wm-shine'),
    S('M5.6 9.6Q6.1 8.6 7.1 8.3', SN, 0.6, 0.8, 'wm-shine'),
    S('M9.6 7.2Q10.2 6 11.3 5.7', SN, 0.6, 0.6, 'wm-shine')]
}
