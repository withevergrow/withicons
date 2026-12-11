// forge/hand/soft3d/lungs.mjs — a pair of pink lungs: two plump lobes (the left one notched for the heart), a ribbed
// trachea coming down from the top and forking into the two bronchi, whose branches show as darker lines in each lobe.
// Replaces the teal blobs with a stray white bar. Roles (lungs palettes): lobes c1, bronchi c2, trachea c3, light c4.
// Motion: everything wm-k (the lungs breathe from their centre).
const N = 'lungs'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.35 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// face light from the upper left (0), a diagonal tone (1)
const GR = (...k) => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
].filter((_, i) => !k.length || k.includes(i))
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls, g = 0, dx, dy, sh = 0.28) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': sh }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
// a smooth closed curve through points (Catmull-Rom as cubics)
const smooth = pts => { const n = pts.length, g = i => pts[(i + n) % n]
  return `M${q(...pts[0])}` + pts.map((p, i) => { const a = g(i - 1), b = g(i + 1), c = g(i + 2)
    return `C${q(p[0] + (b[0] - a[0]) / 6, p[1] + (b[1] - a[1]) / 6)} ${q(b[0] - (c[0] - p[0]) / 6, b[1] - (c[1] - p[1]) / 6)} ${q(...b)}` }).join('') + 'Z' }
const C1 = v('c1', '#F48FA6'), C2 = v('c2', '#D6455E'), C3 = v('c3', '#7EC8E3'), C4 = v('c4', '#FFE3EA')
// the viewer's left lobe; the right one mirrors it with a heart notch
const L = 'M10.6 9.4C10.4 7.6 9 6.6 7.4 7.2C4.8 8.2 3 11.6 2.8 15.4C2.6 18.4 3.4 20.4 5.2 20.4C7 20.4 9 19.4 10.2 18.4C10.8 17.9 11 17.2 11 16.4Z'
const R = 'M13.4 9.4C13.6 7.6 15 6.6 16.6 7.2C19.2 8.2 21 11.6 21.2 15.4C21.4 18.4 20.6 20.4 18.8 20.4C17.2 20.4 15.6 19.6 14.6 18.8C14.8 17.8 14.4 16.8 13.4 16.2Z'
export default function render() {
  const out = [['defs', {}, GR(0)], ...ground(12.2, 21.6, 9.4)]
  // lobes
  out.push(...solid(L, C1, 'wm-k', 0, 0.4, 0.5, 0.3), ...solid(R, C1, 'wm-k', 0, 0.4, 0.5, 0.3))
  // bronchial branches inside the lobes
  out.push(S('M10.2 11.4C8.6 12.4 7.4 14 6.6 16.4M8.6 12.6C7.4 12.6 6.2 12.8 5 13.6M7.6 14.2C8.2 15.6 8.4 16.8 8.2 18', C2, 0.75, { 'stroke-opacity': 0.55 }, 'wm-k'))
  out.push(S('M13.8 11.4C15.4 12.4 16.6 14 17.4 16.4M15.4 12.6C16.6 12.6 17.8 12.8 19 13.6M16.4 14.2C15.8 15.4 15.6 16.4 15.8 17.6', C2, 0.75, { 'stroke-opacity': 0.55 }, 'wm-k'))
  // trachea forking into the bronchi
  const T = 'M12 2.4V9.6M12 9.4C11.6 10.6 10.8 11.2 9.8 11.6M12 9.4C12.4 10.6 13.2 11.2 14.2 11.6'
  out.push(S(mv(T, 0.3, 0.4), SH, 2.2, { 'stroke-opacity': 0.25 }, 'wm-k'), S(T, C3, 2.2, {}, 'wm-k'))
  out.push(S('M11 3.8H13M11 5.4H13M11 7H13M11 8.6H13', SH, 0.4, { 'stroke-opacity': 0.25, 'stroke-linecap': 'butt' }, 'wm-k'))
  out.push(S('M11.4 3V8.8', SN, 0.5, { 'stroke-opacity': 0.6 }, 'wm-shine'))
  // studio highlights on both lobes
  out.push(S('M4.2 15.4C4.2 12.6 5.4 10 7.4 8.6', C4, 0.9, { 'stroke-opacity': 0.8 }, 'wm-shine'))
  out.push(S('M16 8.4C17.2 8.8 18.2 9.8 18.8 11', C4, 0.7, { 'stroke-opacity': 0.6 }, 'wm-shine'))
  return out
}
