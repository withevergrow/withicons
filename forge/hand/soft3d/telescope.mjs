// forge/hand/soft3d/telescope.mjs — a brass refractor tube with dark bands and a blue objective lens, angled up to the right on a wooden tripod with a clear mount; replaces the chunky blue tube whose tripod did not read.
const N = 'telescope'
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const f = n => +(+n).toFixed(2)
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
// move an absolute path; wall() stacks a few moved copies into the body's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.35 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// face light from the upper left (0), a top-down tone (1)
const DEFS = (...k) => ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.5), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 0.3, y2: 1 }, [stop(0, SN, 0.4), stop(0.35, SN, 0.04), stop(0.65, SH, 0), stop(1, SH, 0.3)]],
].filter((_, i) => !k.length || k.includes(i))]
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls, g = 0, extra = {}) => [P(wall(d), { fill: c, ...extra }, cls), P(wall(d), { fill: SH, 'fill-opacity': 0.28, ...extra }, cls), P(d, { fill: c, ...extra }, cls), P(d, { fill: u(g), ...extra }, cls)]
const BRASS = v('c1', '#E2A93B'), BAND = v('c2', '#8C5A2E'), LENS = v('c4', '#7FB2FF'), WOOD = v('c3', '#7A4E2A')
// the tube's axis, eyepiece low left to the objective up right
const E = [4, 13.6], O = [19.2, 5.2], L = Math.hypot(O[0] - E[0], O[1] - E[1])
const U = [(O[0] - E[0]) / L, (O[1] - E[1]) / L], NN = [-U[1], U[0]]
const pt = (t, s) => [E[0] + U[0] * t + NN[0] * s, E[1] + U[1] * t + NN[1] * s]
const ROT = f(Math.atan2(NN[1], NN[0]) * 180 / Math.PI)
// a tube section from t0 (radius r0) to t1 (radius r1), with a rounded back end
const sec = (t0, r0, t1, r1) => {
  const a = pt(t0, -r0), b = pt(t1, -r1), c = pt(t1, r1), d = pt(t0, r0)
  return `M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}L${f(c[0])} ${f(c[1])}L${f(d[0])} ${f(d[1])}A${r0} ${f(r0 * 0.38)} ${ROT} 0 1 ${f(a[0])} ${f(a[1])}Z`
}
const cap = (t, r, k = 0.38) => { const a = pt(t, -r), b = pt(t, r); return `M${f(a[0])} ${f(a[1])}A${r} ${f(r * k)} ${ROT} 1 1 ${f(b[0])} ${f(b[1])}A${r} ${f(r * k)} ${ROT} 1 1 ${f(a[0])} ${f(a[1])}Z` }
const line = (t0, s0, t1, s1) => { const a = pt(t0, s0), b = pt(t1, s1); return `M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}` }
export default function render() {
  const out = [DEFS(), ...ground(12, 21.6, 7.4)]
  // tripod: back leg, then the two front legs from the mount
  out.push(S('M12.3 12L13.4 20.6', WOOD, 1.2, {}, 'wm-k'), S('M12.3 12L13.4 20.6', SH, 1.2, { 'stroke-opacity': 0.35 }, 'wm-k'))
  out.push(S('M11.8 12L6.4 21', WOOD, 1.45, {}, 'wm-k'), S('M12.4 12L17.6 21', WOOD, 1.45, {}, 'wm-k'))
  out.push(S('M11.3 13.2L7.2 20', SN, 0.4, { 'stroke-opacity': 0.4 }, 'wm-shine'))
  out.push(P(ell(12.1, 11.9, 1.5), { fill: BAND }, 'wm-k'), P(ell(12.1, 11.9, 1.5), { fill: u(0) }, 'wm-k'))
  // the tube (tilts on the mount)
  const eye = sec(0, 0.85, 3.2, 0.95), body = sec(3, 1.55, 13.3, 1.95), hood = sec(13.1, 2.3, L, 2.45)
  for (const d of [eye, body, hood]) out.push(P(wall(d, 0.3, 0.4), { fill: BRASS }, 'wm-a'), P(wall(d, 0.3, 0.4), { fill: SH, 'fill-opacity': 0.3 }, 'wm-a'))
  out.push(P(eye, { fill: BAND }, 'wm-a'), P(eye, { fill: u(1) }, 'wm-a'))
  out.push(P(body, { fill: BRASS }, 'wm-a'), P(body, { fill: u(1) }, 'wm-a'))
  out.push(P(hood, { fill: BRASS }, 'wm-a'), P(hood, { fill: u(1) }, 'wm-a'))
  // rings and the mount clamp
  out.push(S(line(8.3, -1.75, 8.3, 1.75), BAND, 1.1, { 'stroke-linecap': 'butt' }, 'wm-a'))
  out.push(S(line(13.2, -2.15, 13.2, 2.15), BAND, 0.8, { 'stroke-linecap': 'butt' }, 'wm-a'))
  // objective lens
  out.push(P(cap(L, 2.45), { fill: BAND }, 'wm-a'), P(cap(L + 0.05, 1.95), { fill: LENS }, 'wm-a'), P(cap(L + 0.05, 1.95), { fill: u(0) }, 'wm-a'))
  // highlights along the top of the tube
  out.push(S(line(3.6, -1.05, 7.4, -1.25), SN, 0.55, { 'stroke-opacity': 0.8 }, 'wm-shine'))
  out.push(S(line(9.2, -1.35, 12.4, -1.5), SN, 0.55, { 'stroke-opacity': 0.8 }, 'wm-shine'))
  out.push(S(line(14, -1.75, 16.2, -1.8), SN, 0.55, { 'stroke-opacity': 0.8 }, 'wm-shine'))
  // a star the telescope points at
  out.push(P('M21 1.2L21.45 2.35L22.6 2.8L21.45 3.25L21 4.4L20.55 3.25L19.4 2.8L20.55 2.35Z', { fill: BRASS }, 'wm-deco'))
  return out
}
