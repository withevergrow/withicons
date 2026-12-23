// forge/hand/soft3d/fishing-rod.mjs — a fishing rod leaning on the diagonal: a cork grip, a steel reel with a crank, a tapering dark rod with line guides,
// and a line from the tip to a red and white float over a steel hook. Replaces the red stick with an orange hook.
// Roles: rod c1, steel c2, float c3, line c4, cork accent. Motion: line, float and hook wm-a (drop).
const N = 'fishing-rod'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...(op == null ? {} : { 'stroke-opacity': op }) }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx, ry = 1.3) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, rx * k, ry * k), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// 0 pillow light from the upper left, 1 diagonal tone, 2 glossy sphere
const GR = (...k) => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.5), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.28)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['radialGradient', { id: id(2), cx: 0.34, cy: 0.28, r: 0.85 }, [stop(0, SN, 0.62), stop(0.35, SN, 0.08), stop(0.64, SH, 0), stop(1, SH, 0.36)]],
].filter((_, i) => k.includes(i))
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls = 'wm-k', g = 0, dx, dy, sh = 0.28) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': sh }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
const C1 = v('c1', '#5A6B84'), C2 = v('c2', '#AEB9C6'), C3 = v('c3', '#E03A34'), C4 = v('c4', '#6FA9C9'), AC = v('accent', '#CF9A5F'), TI = v('tint', '#FFFFFF')
export default function render() {
  const ROD = 'M7.2 15.2L18.7 2.5Q19.1 2.2 19.4 2.5Q19.6 2.8 19.4 3.1L8.4 16.4Z'
  return [['defs', {}, GR(1, 2)], ...ground(10.4, 21.8, 8.6, 1.1),
    ...solid(ROD, C1, 'wm-k', 1, 0.3, 0.3, 0.35), S('M9.2 13.6L17.6 4.3', SN, 0.5, 0.7, 'wm-shine'),
    // cork grip with its end cap
    S('M3.9 19.7L8 15.2', SH, 2.9, 0.28), S('M3.5 19.3L7.6 14.8', AC, 2.8), S('M3.9 19.7L8 15.2', SH, 1.5, 0.12), S('M3.1 18.4L6.6 14.6', SN, 0.55, 0.6, 'wm-shine'),
    S('M4.3 17L5.9 18.4M5.6 15.6L7.2 17', SH, 0.35, 0.3), S('M7.9 13.7L9 14.7', C2, 1.2),
    // reel under the rod
    S('M9.6 14.4L11.2 16', C2, 1.3), ...solid(ell(12, 16.9, 2.9), C2, 'wm-k', 2, 0.4, 0.5, 0.4), P(ell(12, 16.9, 1.8), { fill: C1 }), P(ell(12, 16.9, 1.8), { fill: u(2), 'fill-opacity': 0.6 }),
    S('M12 16.9L14 19.5', C2, 0.9), P(ell(12, 16.9, 0.65), { fill: C2 }), P(ell(14.2, 19.8, 0.95), { fill: C3 }), P(ell(13.9, 19.5, 0.28), { fill: SN, 'fill-opacity': 0.8 }, 'wm-shine'),
    S('M10 16.4A2.1 2.1 0 0 1 11.2 15', SN, 0.45, 0.85, 'wm-shine'),
    // guides
    S('M12.4 11.4L13.2 12.1M15.6 7.8L16.3 8.4', C2, 0.8),
    // line, float, hook
    S('M19.2 2.8C20 5 20.2 7 20.2 9.4', C4, 0.45, null, 'wm-a'), S('M20.2 9L20.2 15.2', C4, 0.45, null, 'wm-a'),
    P(ell(20.35, 11.35, 1.75), { fill: SH, 'fill-opacity': 0.4 }, 'wm-a'), P(ell(20.2, 11.1, 1.75), { fill: TI }, 'wm-a'), P('M18.45 11.1A1.75 1.75 0 0 1 21.95 11.1Z', { fill: C3 }, 'wm-a'), P(ell(20.2, 11.1, 1.75), { fill: u(2) }, 'wm-a'),
    S('M20.2 14.6V17.4A1.5 1.5 0 0 1 17.2 17.4L18 16.8', SH, 1, 0.5, 'wm-a'), S('M20.2 14.6V17.4A1.5 1.5 0 0 1 17.2 17.4L18 16.8', C2, 0.8, null, 'wm-a')]
}
