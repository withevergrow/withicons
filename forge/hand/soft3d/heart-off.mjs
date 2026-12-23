// forge/hand/soft3d/heart-off.mjs: the plump red heart of heart-pulse with the small red off badge standing on its lower-right side.
const N = 'heart-off'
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
const C1 = v('c1', '#EE3350'), DK = v('shadow', '#7A0A22')
const HEART = 'M12 19.8C10.2 18.7 2.4 14.4 2.4 8.4C2.4 5.2 4.8 2.9 7.7 2.9C9.5 2.9 11.1 3.8 12 5.3C12.9 3.8 14.5 2.9 16.3 2.9C19.2 2.9 21.6 5.2 21.6 8.4C21.6 14.4 13.8 18.7 12 19.8Z'
export default function render() {
  const out = [['defs', {}, [
    ['radialGradient', { id: id(0), gradientUnits: 'userSpaceOnUse', cx: 7.8, cy: 6.4, r: 15 }, [stop(0, SN, 0.5), stop(0.22, SN, 0.22), stop(0.48, SN, 0), stop(0.48, DK, 0), stop(0.72, DK, 0.12), stop(1, DK, 0.46)]],
    lin(1, 0, 6, 0, 21, [0, DK, 0.45], [1, DK, 0.72]), GS(),
  ]], ...ground(12, 21.6, 8.6, 1.5)]
  const w = wall(HEART, 0.4, 1.2, 8), face = sc(HEART, 0.962, 12, 11, 0.12, 0.16)
  out.push(F(w, C1), F(w, u(1)), F(HEART, C1), F(HEART, SN, 0.45), F(face, C1), F(face, u(0)))
  out.push(S('M4.4 8.2C4.5 6.4 5.7 5.1 7.4 4.9', SN, 0.8, 0.8, 'wm-shine'))
  // the "off" badge (same as camera-off): a glossy red button with a white bar in front of the heart
  const cx = 17.9, cy = 17.5, r = 3.3, d = ell(cx, cy, r), bw = wall(d, 0.35, 0.65, 3), RED = v('accent', '#E8392E')
  out[0][2].push(['radialGradient', { id: id(2), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.3)]])
  out.push(F(ell(cx + 0.45, cy + 0.85, r + 0.3), SH, 0.14, 'wm-s'), F(ell(cx + 0.25, cy + 0.5, r + 0.1), SH, 0.16, 'wm-s'), F(ell(cx, cy, r + 0.55), SN, 0.92, 'wm-s'))
  out.push(F(bw, RED, 1, 'wm-s'), F(bw, SH, 0.3, 'wm-s'), F(d, RED, 1, 'wm-s'), F(d, u(2), 1, 'wm-s'))
  out.push(S('M16.25 19.15L19.55 15.85', SH, 1.35, 0.25, 'wm-s'), S('M16.18 18.89L19.48 15.59', SN, 1.3, 1, 'wm-s'), S('M15.85 16.84A2.24 2.24 0 0 1 17.4 15.32', SN, 0.45, 0.55, 'wm-shine'))
  return out
}
