// forge/hand/soft3d/heart-crack.mjs — the plump red heart of heart-pulse, split from the notch to the tip by one clean jagged dark-red crack. Motion: the whole icon.
const N = 'heart-crack'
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
const C1 = v('c1', '#EE3350'), C3 = v('c3', '#7A0F1E'), DK = v('shadow', '#7A0A22')
const HEART = 'M12 19.8C10.2 18.7 2.4 14.4 2.4 8.4C2.4 5.2 4.8 2.9 7.7 2.9C9.5 2.9 11.1 3.8 12 5.3C12.9 3.8 14.5 2.9 16.3 2.9C19.2 2.9 21.6 5.2 21.6 8.4C21.6 14.4 13.8 18.7 12 19.8Z'
const CRACK = 'M11.5 4.6L12 5.3L13.1 4L11.7 9L14.6 11.8L12.3 15L12 19.4L10.1 15.1L12.2 12.1L9.4 9.4Z'
export default function render() {
  const out = [['defs', {}, [
    ['radialGradient', { id: id(0), gradientUnits: 'userSpaceOnUse', cx: 7.8, cy: 6.4, r: 15 }, [stop(0, SN, 0.5), stop(0.22, SN, 0.22), stop(0.48, SN, 0), stop(0.48, DK, 0), stop(0.72, DK, 0.12), stop(1, DK, 0.46)]],
    lin(1, 0, 6, 0, 21, [0, DK, 0.45], [1, DK, 0.72]), GS(),
  ]], ...ground(12, 21.6, 8.6, 1.5)]
  const w = wall(HEART, 0.4, 1.2, 8), face = sc(HEART, 0.962, 12, 11, 0.12, 0.16)
  out.push(F(w, C1), F(w, u(1)), F(HEART, C1), F(HEART, SN, 0.45), F(face, C1), F(face, u(0)))
  // the crack: a tapering jagged split with a lit right lip, its depth in deep red
  out.push(F(mv(CRACK, 0.35, 0.3), SN, 0.4), F(CRACK, C3), F(CRACK, DK, 0.35), S('M11.7 5.6L9.7 9.3L12.5 11.9L10.3 15L11.8 18.9', DK, 0.4, 0.5))
  out.push(S('M4.4 8.2C4.5 6.4 5.7 5.1 7.4 4.9', SN, 0.8, 0.8, 'wm-shine'))
  return out
}
