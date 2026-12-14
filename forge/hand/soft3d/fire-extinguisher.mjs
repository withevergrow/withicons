// forge/hand/soft3d/fire-extinguisher.mjs — an upright red cylinder with a domed top and a cream label band, a dark valve with a silver lever and carry handle, and a separate curved hose ending in a dark nozzle (the generated lump merged everything into one mass).
const N = 'fire-extinguisher'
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
const C1 = v('c1', '#E0312E'), C2 = v('c2', '#3B3F4A'), C3 = v('c3', '#F4F1EA'), C4 = v('c4', '#C9CED6')
const BODY = 'M6.6 11.6Q6.6 8 11 8Q15.4 8 15.4 11.6V19.2Q15.4 20.8 13.8 20.8H8.2Q6.6 20.8 6.6 19.2Z'
const BAND = 'M6.6 13Q11 13.9 15.4 13V16.6Q11 17.5 6.6 16.6Z'
const HOSE = 'M12.9 6.7C16.6 6.7 18.7 8.3 18.7 11.8V13.4'
const NOZ = 'M17.75 13.2H19.65L20.1 17.3Q18.7 18 17.3 17.3Z'
export default function render() {
  return fin([...ground(11.6, 21.6, 7.4),
    // hose and nozzle (moving part)
    S(mv(HOSE, 0.25, 0.4), SH, 1.5, 0.25, 'wm-a'), S(HOSE, C2, 1.4, 1, 'wm-a'), S(HOSE, SN, 0.4, 0.3, 'wm-shine'),
    ...solid(NOZ, C2, 'wm-a', 2, 0, 0.2, 0.35),
    // carry handle and lever, then the valve
    S('M10.4 6.9H6', C4, 1.3), S('M6 6.9H10.4', SH, 0.4, 0.25),
    S('M11.6 4.6L5.6 3.5', C4, 1.3), S('M11.2 4.1L6.2 3.2', SN, 0.4, 0.6, 'wm-shine'),
    ...solid(rr(9.2, 4.2, 3.6, 4.6, 0.8), C2, 'wm-k', 2, 0, 0.2, 0.35),
    // body, label band, rim light
    ...solid(BODY, C1, 'wm-k', 2, 0.16, 0, 0), P(BODY, { fill: u(0), 'fill-opacity': 0.6 }),
    P(BAND, { fill: C3 }), P(BAND, { fill: u(2) }),
    S('M8 10.6Q8.4 9.2 10 9', SN, 0.7, 0.8, 'wm-shine'), S('M8 18.2V19', SN, 0.7, 0.5, 'wm-shine')])
}
