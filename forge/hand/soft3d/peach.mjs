// forge/hand/soft3d/peach.mjs — a round ripe peach: warm peach skin with a rosy blush, one soft cleft curving from the dip, a short stem and a
// green leaf. Replaces the pale ball with a green worm. Roles: skin c1, blush c2, leaf c3, light c4. Motion: stem and leaf wm-a.
const N = 'peach'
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
const C1 = v('c1', '#FFB07C'), C2 = v('c2', '#EC5A58'), C3 = v('c3', '#5E9E35'), C4 = v('c4', '#FFF0E2')
export default function render() {
  const BODY = 'M12.4 6.6C14 5.2 16.6 5.2 18.4 6.8C20.6 8.8 21.2 12 20 15.2C18.8 18.6 15.8 21 12 21C8.2 21 5.2 18.6 4 15.2C2.8 12 3.4 8.8 5.6 6.8C7.6 5 10.6 5 12.4 6.6Z'
  // the smaller lobe, right of the cleft
  const LOBE = 'M12.4 6.6C14 5.2 16.6 5.2 18.4 6.8C20.6 8.8 21.2 12 20 15.2C18.8 18.6 15.8 21 12 21C15.6 17.4 16 10.8 12.4 6.6Z'
  return [['defs', {}, [...GR(0, 1), ['radialGradient', { id: id(3), cx: 0.74, cy: 0.66, r: 0.62 }, [stop(0, C2, 0.85), stop(0.5, C2, 0.45), stop(1, C2, 0)]]]], ...ground(12.4, 21.5, 7.8, 1.3),
    ...solid(BODY, C1, 'wm-k', 0, 0.4, 0.5, 0.25), P(BODY, { fill: u(3) }), P(LOBE, { fill: C2, 'fill-opacity': 0.16 }),
    S('M12.4 6.8C15.8 10.6 15.6 16.6 12.6 20', C2, 0.75, 0.85), S('M13.4 7.3C16.4 11 16.2 16.4 13.8 19.4', C4, 0.45, 0.5, 'wm-shine'),
    P(ell(12.4, 7, 2.2, 0.65), { fill: C2, 'fill-opacity': 0.5 }),
    S('M5.9 13C5.8 10.8 6.6 9 8.2 8', C4, 1.2, 0.85, 'wm-shine'), P(ell(6.5, 15.2, 0.55), { fill: C4, 'fill-opacity': 0.8 }, 'wm-shine'),
    S('M12.4 7.2C12.3 5.6 12 4.2 11.2 3', C3, 1.2, null, 'wm-a'), S('M12.6 7.2C12.5 5.6 12.2 4.2 11.4 3', SH, 1.1, 0.42, 'wm-a'),
    ...leaf('M12.4 5.4C13 2.6 16.2 1.2 20.2 2.2C19 5.4 15.8 6.8 12.4 5.4Z', 'M13.8 4.9C15.4 4.4 17 3.6 18.6 2.8', C3)]
}
