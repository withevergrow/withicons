// forge/hand/soft3d/tooth.mjs — a solid, glossy white molar: two soft cusps, two rounded roots, cool shading so it holds on
// white, one clean gloss and a sparkle. No slit or hole anywhere. Roles: enamel c1, sparkle accent c3. Motion: wm-k jelly.
const N = 'tooth'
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
// scale a curve path (M L C) about cx cy and nudge it: the face inside its lit rim
const sc = (d, k, cx, cy, dx = 0, dy = 0) => d.replace(/([MLC])([^MLCZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).map(Number)
  .map((x, i) => f(i % 2 ? cy + (x - cy) * k + dy : cx + (x - cx) * k + dx)).join(' '))
const C1 = v('c1', '#FAFCFF'), C3 = v('c3', '#7CC4F2'), DK = v('shadow', '#4A6A92')
const TOOTH = 'M11.6 4.7C10.2 3.6 8.4 2.7 6.5 3.1C3.8 3.7 2.6 6.2 3 9.1C3.4 11.7 4.9 13.2 5.4 15.6C6 18.3 6.2 20.1 8 20.1C9.9 20.1 9.7 17.8 10.2 15.9C10.5 14.7 10.9 14.1 11.6 14.1C12.3 14.1 12.7 14.7 13 15.9C13.5 17.8 13.3 20.1 15.2 20.1C17 20.1 17.2 18.3 17.8 15.6C18.3 13.2 19.8 11.7 20.2 9.1C20.6 6.2 19.4 3.7 16.7 3.1C14.8 2.7 13 3.6 11.6 4.7Z'
const SPARK = (x, y, r) => `M${f(x)} ${f(y - r)}C${f(x + r * 0.16)} ${f(y - r * 0.3)} ${f(x + r * 0.3)} ${f(y - r * 0.16)} ${f(x + r)} ${f(y)}C${f(x + r * 0.3)} ${f(y + r * 0.16)} ${f(x + r * 0.16)} ${f(y + r * 0.3)} ${f(x)} ${f(y + r)}C${f(x - r * 0.16)} ${f(y + r * 0.3)} ${f(x - r * 0.3)} ${f(y + r * 0.16)} ${f(x - r)} ${f(y)}C${f(x - r * 0.3)} ${f(y - r * 0.16)} ${f(x - r * 0.16)} ${f(y - r * 0.3)} ${f(x)} ${f(y - r)}Z`
export default function render() {
  const out = [['defs', {}, [
    ['radialGradient', { id: id(0), gradientUnits: 'userSpaceOnUse', cx: 8, cy: 7, r: 15.5 }, [stop(0, DK, 0), stop(0.3, DK, 0.03), stop(0.6, DK, 0.16), stop(1, DK, 0.44)]],
    lin(1, 0, 6, 0, 21, [0, DK, 0.42], [1, DK, 0.62]), GS(),
  ]], ...ground(11.9, 21.7, 8, 1.4)]
  const w = wall(TOOTH, 0.6, 0.9, 8), face = sc(TOOTH, 0.965, 11.6, 11, 0.02, 0.02)
  out.push(F(w, C1), F(w, u(1)), F(TOOTH, C1), F(TOOTH, DK, 0.2), F(face, C1), F(face, u(0)))
  out.push(S('M5.1 8.9C4.9 7 5.6 5.5 7.2 5.1', SN, 1.1, 1, 'wm-shine'))
  out.push(F(SPARK(21.4, 17.6, 1.9), C3, 1, 'wm-deco'))
  return out
}
