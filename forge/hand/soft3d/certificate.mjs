// forge/hand/soft3d/certificate.mjs — a cream paper sheet with a softly curled lower-left corner, a title bar and text
// lines, and a gold/red rosette seal with ribbon tails at the lower right. Motion: rosette wm-a (glows), sparkle wm-deco.
const N = 'certificate'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.35 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// face light from the upper left (0), a diagonal tone (1)
const GR = () => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.5), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
]
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls, g = 0, dx, dy) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': 0.28 }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
const PAPER = v('c1', '#FFF4DC'), GOLD = v('c2', '#F2B33D'), SEAL = v('c3', '#E0463F'), INK = v('c4', '#B98E55')
// scalloped rosette outline
const scallop = (cx, cy, r, amp, n) => 'M' + Array.from({ length: 96 }, (_, i) => {
  const t = i / 96 * Math.PI * 2, rr2 = r + amp * Math.cos(n * t)
  return `${f(cx + rr2 * Math.cos(t))} ${f(cy + rr2 * Math.sin(t))}`
}).join('L') + 'Z'
export default function render() {
  const SHEET = 'M4.5 3.5H19.5A2 2 0 0 1 21.5 5.5V16.5A2 2 0 0 1 19.5 18.5H6.8C5.2 18.5 4.6 17.6 3.9 17.9C3.1 17.4 2.5 16.6 2.5 15.6V5.5A2 2 0 0 1 4.5 3.5Z'
  const CURL = 'M2.6 15.2C3.4 15.5 5.4 15.6 6.9 15.3C6.3 16.4 6.4 17.6 6.8 18.5C5.3 18.6 3.6 18.2 2.6 15.2Z'
  const cx = 16.6, cy = 14.4
  const tail = s => `M${f(cx + s * 0.4)} ${f(cy + 1)}L${f(cx + s * 2.3)} ${f(cy + 7.2)}L${f(cx + s * 1.05)} ${f(cy + 6.3)}L${f(cx + s * 0.1)} ${f(cy + 7.4)}L${f(cx - s * 1.3)} ${f(cy + 1.4)}Z`
  return [
    ['defs', {}, GR()],
    ...ground(12, 21.6, 9.4),
    ...solid(SHEET, PAPER, 'wm-k'),
    // border, title, lines
    P(rr(4.3, 5.2, 15.4, 11.4, 1.2), { fill: 'none', stroke: INK, 'stroke-width': 0.45, 'stroke-opacity': 0.55 }, 'wm-k'),
    S('M7 7.9H17', INK, 1.3, {}, 'wm-k'),
    S('M6.5 10.6H15.5M6.5 13H12', SH, 0.8, { 'stroke-opacity': 0.25 }, 'wm-k'),
    // the curled corner: shaded underside rolling up
    P(CURL, { fill: PAPER }, 'wm-k'), P(CURL, { fill: u(1) }, 'wm-k'), S('M6.9 15.3C6.3 16.4 6.4 17.6 6.8 18.5', SH, 0.35, { 'stroke-opacity': 0.3 }, 'wm-k'),
    S('M3.1 15.5C4.4 15.9 5.6 15.8 6.7 15.5', SN, 0.4, { 'stroke-opacity': 0.8 }, 'wm-shine'),
    S('M4.6 4.3H18.5', SN, 0.55, { 'stroke-opacity': 0.7 }, 'wm-shine'),
    // ribbon tails, then the rosette
    ...solid(tail(-1), SEAL, 'wm-a', 1, 0.25, 0.3), ...solid(tail(1), SEAL, 'wm-a', 1, 0.25, 0.3),
    P(ell(cx + 0.35, cy + 0.5, 3.4), { fill: SH, 'fill-opacity': 0.25 }, 'wm-a'),
    ...solid(scallop(cx, cy, 3.1, 0.35, 12), GOLD, 'wm-a', 0, 0.3, 0.35),
    P(ell(cx, cy, 2.05), { fill: SEAL }, 'wm-a'), P(ell(cx, cy, 2.05), { fill: u(0) }, 'wm-a'),
    P(ell(cx, cy, 2.05), { fill: 'none', stroke: SH, 'stroke-width': 0.3, 'stroke-opacity': 0.25 }, 'wm-a'),
    S(`M${f(cx - 1.3)} ${f(cy + 0.1)}A1.3 1.3 0 0 1 ${f(cx - 0.1)} ${f(cy - 1.3)}`, SN, 0.45, { 'stroke-opacity': 0.85 }, 'wm-shine'),
    P(ell(cx - 1.7, cy - 2, 0.4), { fill: SN, 'fill-opacity': 0.9 }, 'wm-deco'),
  ]
}
