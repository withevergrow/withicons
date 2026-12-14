// forge/hand/soft3d/firecracker-string.mjs — three clean red cracker cylinders with gold bands, evenly spaced on a sagging rope, the rope's end lit with one spark (the generated blobs were mushy at 24px).
const N = 'firecracker-string'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF'), INK = v('ink', '#2B2F3A')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
// move an absolute path (M L H V Q C A Z)
const mv = (d, dx, dy) => d.replace(/([MLCQHVA])([^MLCQHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.35, dy = 0.65, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.25 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// light from the upper left: pillow (0), diagonal tone (1), upright cylinder lit left (2), lying cylinder lit on top (3), sphere (4)
const GR = () => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SH, 0.12), stop(0.25, SN, 0.42), stop(0.45, SN, 0.05), stop(0.8, SH, 0.16), stop(1, SH, 0.36)]],
  ['linearGradient', { id: id(3), x1: 0, y1: 0, x2: 0, y2: 1 }, [stop(0, SH, 0.08), stop(0.25, SN, 0.4), stop(0.45, SN, 0.04), stop(0.8, SH, 0.18), stop(1, SH, 0.38)]],
  ['radialGradient', { id: id(4), cx: 0.34, cy: 0.28, r: 0.85 }, [stop(0, SN, 0.6), stop(0.3, SN, 0.14), stop(0.62, SH, 0), stop(1, SH, 0.4)]],
]
// a pillowy solid: rounded wall below, the face, its light, a faint rim
const solid = (d, c, cls = 'wm-k', g = 0, rim = 0.16, dx = 0.35, dy = 0.65) => [
  ...(dx || dy ? [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': 0.3 }, cls)] : []),
  P(d, { fill: c }, cls), ...(g >= 0 ? [P(d, { fill: u(g) }, cls)] : []),
  ...(rim ? [P(d, { fill: 'none', stroke: INK, 'stroke-width': 0.35, 'stroke-opacity': rim, 'stroke-linejoin': 'round' }, cls)] : [])]
// prepend the gradients the drawing uses
const fin = nodes => { const s = JSON.stringify(nodes); return [['defs', {}, GR().filter(g => s.includes(`url(#${g[1].id})`))], ...nodes] }
const C1 = v('c1', '#E0241B'), C2 = v('c2', '#F7C948'), C3 = v('c3', '#FF8A3D'), C4 = v('c4', '#C9A46A')
const R = 2.35, RY = 0.75, TOP = 8.6, BOT = 18.6
const ropeY = x => { const t = (x - 2.6) / 18.8; return 4.4 + 8.4 * t * (1 - t) }
const band = (x, y) => `M${f(x - R)} ${y}A${R} ${RY} 0 0 0 ${f(x + R)} ${y}V${f(y + 1.1)}A${R} ${RY} 0 0 1 ${f(x - R)} ${f(y + 1.1)}Z`
const star = (x, y, R0, r) => Array.from({ length: 16 }, (_, i) => { const a = Math.PI * i / 8 - Math.PI / 2, k = i % 2 ? r : (i % 4 ? R0 * 0.72 : R0); return `${i ? 'L' : 'M'}${f(x + k * Math.cos(a))} ${f(y + k * Math.sin(a))}` }).join('') + 'Z'
const cracker = x => {
  const body = `M${f(x - R)} ${TOP}V${BOT}A${R} ${RY} 0 0 0 ${f(x + R)} ${BOT}V${TOP}Z`
  return [S(`M${x} ${f(ropeY(x))}V${TOP}`, C4, 0.7),
    P(body, { fill: C1 }), P(body, { fill: u(2) }),
    P(band(x, TOP + 1.5), { fill: C2 }), P(band(x, TOP + 1.5), { fill: u(2) }),
    P(band(x, BOT - 2.4), { fill: C2 }), P(band(x, BOT - 2.4), { fill: u(2) }),
    P(ell(x, TOP, R, RY), { fill: C1 }), P(ell(x, TOP, R, RY), { fill: SN, 'fill-opacity': 0.35 }),
    S(`M${f(x - 1.4)} ${f(TOP + 3.6)}V${f(BOT - 3.4)}`, SN, 0.5, 0.45, 'wm-shine')]
}
export default function render() {
  const rope = 'M2.6 4.4Q12 8.6 20.4 4.85'
  return fin([...ground(12, 21.2, 8.6),
    S(mv(rope, 0.2, 0.35), SH, 1.1, 0.22), S(rope, C4, 1.1), P(ell(2.6, 4.4, 0.9), { fill: C4 }),
    ...cracker(5.8), ...cracker(12), ...cracker(18.2),
    P(star(21.1, 4.2, 2.4, 0.85), { fill: C2, stroke: C2, 'stroke-width': 0.3, 'stroke-linejoin': 'round' }, 'wm-s'),
    P(ell(21.1, 4.2, 1), { fill: C3 }, 'wm-s'), P(ell(21, 4.05, 0.45), { fill: SN, 'fill-opacity': 0.95 }, 'wm-s')])
}
