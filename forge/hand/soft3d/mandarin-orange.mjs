// forge/hand/soft3d/mandarin-orange.mjs — a squat ripe mandarin with a dimpled rind, a green star calyx, a short stem and one glossy leaf. Replaces the
// orange disc with holes and a hollow leaf. Roles: rind c1, leaf c2, light c3, dark rind c4. Motion: stem and leaf wm-a at (12, 9.5).
const N = 'mandarin-orange'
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
// a small leaf with a midrib
const leaf = (d, rib, c, cls = 'wm-a') => [...solid(d, c, cls, 1, 0.25, 0.35, 0.3), S(rib, SN, 0.4, 0.55, 'wm-shine')]
const C1 = v('c1', '#F98F1D'), C2 = v('c2', '#3E9142'), C3 = v('c3', '#FFE0AE'), C4 = v('c4', '#CC5A0C')
export default function render() {
  const BODY = 'M12 7.2C13.6 6.2 16.2 6 18.2 7.4C20.4 8.8 21.6 11 21.4 13.8C21.2 18 17.4 20.9 12 20.9C6.6 20.9 2.8 18 2.6 13.8C2.4 11 3.6 8.8 5.8 7.4C7.8 6 10.4 6.2 12 7.2Z'
  const PORES = [[9.6, 12], [12.8, 11.8], [16, 11.4], [18.6, 12.8], [11, 14.4], [14.4, 14.2], [17.2, 15.4], [8, 15.4], [12.8, 17], [15.6, 17.6], [9.8, 17.8]]
  return [['defs', {}, [['radialGradient', { id: id(0), cx: 0.32, cy: 0.28, r: 0.9 }, [stop(0, SN, 0.5), stop(0.36, SN, 0.05), stop(0.55, C4, 0), stop(1, C4, 0.8)]], ...GR(1)]], ...ground(12.4, 21.4, 8.6, 1.3),
    P(wall(BODY, 0.35, 0.5), { fill: C4 }), P(BODY, { fill: C1 }), P(BODY, { fill: u(0) }),
    S('M12 8.6C10.4 9.2 8.8 9.4 7.4 9.2M12 8.6C13.8 9.2 15.4 9.3 17 8.9M12 8.8C12.2 9.6 12.3 10.2 12.3 10.8', C4, 0.45, 0.6),
    P(PORES.map(([x, y]) => ell(x, y, 0.27, 0.22)).join(''), { fill: C4, 'fill-opacity': 0.6 }),
    S('M4.9 14.4C4.6 12.4 5.3 10.6 6.8 9.6', C3, 1.15, 0.95, 'wm-shine'), P(ell(5.7, 16.4, 0.5), { fill: C3, 'fill-opacity': 0.85 }, 'wm-shine'),
    // calyx, stem, leaf
    P('M12 6.6L13.1 7.5L14.8 7.4L13.9 8.6L14.4 9.8L12.8 9.4L12 10.3L11.2 9.4L9.6 9.8L10.1 8.6L9.2 7.4L10.9 7.5Z', { fill: C2, stroke: C2, 'stroke-width': 0.5, 'stroke-linejoin': 'round' }, 'wm-a'),
    S('M12 8.4C12 6.6 11.8 5 11 3.6', C2, 1.35, null, 'wm-a'), S('M12.25 8.4C12.25 6.6 12.05 5 11.3 3.6', SH, 0.8, 0.35, 'wm-a'),
    ...leaf('M12.2 5.8C12.8 2.8 16.2 1.4 20.4 2.6C19.2 5.9 15.8 7.4 12.2 5.8Z', 'M13.6 5.3C15.2 4.8 17 4 18.8 3.2', C2)]
}
