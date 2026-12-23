// forge/hand/soft3d/dhak.mjs — a brown barrel drum lying on its side: a cream drum head facing left, a red ring round the head and a red rim at the far end, white zigzag lacing across the bulging barrel, and two crossed sticks above (the generated lump read as a pot or bag).
const N = 'dhak'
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
const C1 = v('c1', '#9A5428'), C2 = v('c2', '#F6EEDD'), C3 = v('c3', '#D8352F'), C4 = v('c4', '#E8B45C')
const BODY = 'M5 8.9Q12 6.5 19 8.9A1.9 5.3 0 0 1 19 19.5Q12 21.9 5 19.5Z'
const ZIG = 'M7.4 9.2L9.4 19.4L11.2 8.5L13 19.7L14.8 8.5L16.6 19.4'
export default function render() {
  return fin([...ground(12.2, 21.6, 9),
    // sticks behind (crossed, ball tips)
    S('M9.2 7.2L15.6 2.4', SH, 1.1, 0.22), S('M8.9 6.9L15.3 2.1', C4, 1), P(ell(15.6, 1.95, 0.9), { fill: C4 }),
    S('M15 7.2L8.6 2.4', SH, 1.1, 0.22), S('M15.3 6.9L8.9 2.1', C4, 1), P(ell(8.6, 1.95, 0.9), { fill: C4 }),
    // barrel
    P(BODY, { fill: C1 }), P(BODY, { fill: u(3) }),
    P('M17.2 8.7A1.9 5.6 0 0 0 17.2 19.8', { fill: 'none', stroke: C3, 'stroke-width': 1.3 }),
    // lacing (moving part)
    S(mv(ZIG, 0.2, 0.3), SH, 0.8, 0.3, 'wm-a'), S(ZIG, C2, 0.75, 1, 'wm-a'),
    // the left head facing us
    P(ell(5, 14.2, 2.2, 5.5), { fill: C3 }), P(ell(5, 14.2, 1.7, 4.9), { fill: C2 }), P(ell(5, 14.2, 1.7, 4.9), { fill: u(4) }),
    S('M10 8.2Q13 7.6 16 8.1', SN, 0.6, 0.55, 'wm-shine')])
}
