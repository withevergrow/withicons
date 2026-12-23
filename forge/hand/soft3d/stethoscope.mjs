// forge/hand/soft3d/stethoscope.mjs — a stethoscope in one unbroken line: soft ear tips, polished metal ear tubes, blue
// tubing that joins at a Y and loops up to a solid metal chest piece (a full disc with a raised diaphragm, no hole).
// Roles: tubing c1, metal c2, dark metal c3. Motion: hangs and swings from 9 3, beats at the chest piece 19 11.
const N = 'stethoscope'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, ...s) => ['linearGradient', { id: id(n), gradientUnits: 'userSpaceOnUse', x1: f(x1), y1: f(y1), x2: f(x2), y2: f(y2) }, s.map(a => stop(...a))]
const rad = (n, cx, cy, r, ...s) => ['radialGradient', { id: id(n), gradientUnits: 'userSpaceOnUse', cx, cy, r }, s.map(a => stop(...a))]
const F = (d, fill, o = 1, cls = 'wm-k') => ['path', { d, fill, ...(o < 1 ? { 'fill-opacity': o } : {}), class: cls }]
const S = (d, stroke, w, o = 1, cls = 'wm-k') => ['path', { d, fill: 'none', stroke, 'stroke-width': w, ...(o < 1 ? { 'stroke-opacity': o } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls }]
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 1 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 1 ${f(x - rx)} ${f(y)}Z`
// a soft contact shadow: gradient 9
const GS = () => ['radialGradient', { id: id(9), cx: 0.5, cy: 0.5, r: 0.5 }, [stop(0, SH, 0.34), stop(0.45, SH, 0.2), stop(1, SH, 0)]]
const ground = (cx, cy, rx, ry = 1.7) => [F(ell(cx, cy, rx, ry), u(9), 1, 'wm-shadow')]
// move an absolute path; wall() stacks close copies into one path: the solid's even thickness, no gaps
const mv = (d, dx, dy) => d.replace(/([MLCQA])([^MLCQAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).map(Number)
  .map((x, i) => c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx, dy, n = 5) => Array.from({ length: n + 1 }, (_, i) => mv(d, dx * i / n, dy * i / n)).join('')
const C1 = v('c1', '#2B7BE4'), C2 = v('c2', '#CBD5E1'), C3 = v('c3', '#7C8BA1'), DK = v('shadow', '#132A52')
const EARS = 'M5.6 2.7C3.9 2.8 3.2 3.9 3.3 5.6L3.5 7.4M12.2 2.7C13.9 2.8 14.6 3.9 14.5 5.6L14.3 7.4'
const YOKE = 'M3.5 7.2C3.9 10.3 5.9 12.5 8.9 12.5C11.9 12.5 13.9 10.3 14.3 7.2'
const LOOP = 'M8.9 12.6L8.9 15C8.9 17.7 10.8 19.5 13.7 19.5C17 19.5 19.4 17.7 19.4 15L19.4 12'
// a round tube: thickness, body, core shade on the far side, light on the near side
const tube = (d, c, w, sh = 0.5) => { const k = wall(d, 0.3, 0.6, 3)
  return [S(k, c, w), S(k, DK, w, sh), S(d, c, w), S(mv(d, 0.02 * w, 0.02 * w), SN, w * 0.62, 0.16), S(mv(d, -0.12 * w, -0.12 * w), SN, w * 0.24, 0.6)] }
const disc = (x, y, r, c, g, dx, dy, sh) => { const d = ell(x, y, r), k = wall(d, dx, dy, 4); return [F(k, c), F(k, DK, sh), F(d, c), F(d, u(g))] }
export default function render() {
  const out = [['defs', {}, [
    lin(0, 16.8, 6.5, 22.4, 14, [0, SN, 0.95], [0.4, SN, 0.15], [0.55, DK, 0.04], [1, DK, 0.4]),
    lin(1, 17.4, 7.4, 21.8, 13, [0, DK, 0.22], [0.45, SN, 0.1], [1, SN, 0.9]),
    ['radialGradient', { id: id(2), cx: 0.32, cy: 0.28, r: 0.8 }, [stop(0, SN, 0.7), stop(0.5, SN, 0), stop(0.5, DK, 0), stop(1, DK, 0.35)]], GS(),
  ]], ...ground(12.6, 21.8, 8.4, 1.3)]
  out.push(...tube(LOOP, C1, 1.9), ...tube(YOKE, C1, 1.9), ...tube(EARS, C2, 1.35, 0.45))
  // sleeves where metal enters the tubing, the Y joint
  for (const x of [3.5, 14.3]) out.push(...tube(`M${x} 7.3L${x === 3.5 ? 3.65 : 14.15} 8.3`, C1, 2.3))
  // ear tips
  for (const [x, y] of [[6, 2.7], [11.8, 2.7]]) out.push(...disc(x, y, 1.25, C1, 2, 0.2, 0.45, 0.5))
  // chest piece: stem, heavy bell, rim ring, solid diaphragm
  out.push(...tube('M19.4 14.2L19.4 13', C3, 1.9))
  out.push(...disc(19.4, 9.8, 3.75, C2, 0, 0.45, 0.95, 0.5), F(ell(19.4, 9.8, 2.75), C3), F(ell(19.4, 9.8, 2.75), u(1)))
  out.push(F(ell(19.4, 9.8, 2.25), C2), F(ell(19.4, 9.8, 2.25), SN, 0.6))
  out.push(S('M18 9.7C18.1 8.9 18.7 8.4 19.5 8.4', SN, 0.5, 1, 'wm-shine'))
  return out
}
