// forge/hand/soft3d/candy-bucket.mjs — a cute rounded jack-o-lantern candy pail: lobed orange pumpkin body with a soft
// face, a curved handle, wrapped candies and a swirl lollipop peeking over the dark rim. Motion: whole pail wm-k (rocks).
const N = 'candy-bucket'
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
const ORANGE = v('c1', '#F5892B'), FACE = v('c4', '#4A2C3A'), HANDLE = v('c3', '#5A5F73')
const YEL = v('accent', '#FFD23F'), PINK = v('c2', '#F25C9A'), TEAL = v('tint', '#4CC9B8')
const wrapped = (x, y, c, tilt) => {
  const t = k => [f(x + k * Math.cos(tilt)), f(y + k * Math.sin(tilt))], n = [-Math.sin(tilt), Math.cos(tilt)]
  const [ax, ay] = t(-1.1), [bx, by] = t(-2.4), [cx2, cy2] = t(1.1), [dx, dy] = t(2.4)
  const w = 0.9
  const bow = (px, py, qx, qy) => `M${px} ${py}L${f(qx + n[0] * w)} ${f(qy + n[1] * w)}L${f(qx - n[0] * w)} ${f(qy - n[1] * w)}Z`
  return [P(bow(ax, ay, bx, by) + bow(cx2, cy2, dx, dy), { fill: c }, 'wm-k'), P(bow(ax, ay, bx, by) + bow(cx2, cy2, dx, dy), { fill: SH, 'fill-opacity': 0.18 }, 'wm-k'),
    P(ell(x, y, 1.45, 1.15), { fill: c }, 'wm-k'), P(ell(x, y, 1.45, 1.15), { fill: u(0) }, 'wm-k'),
    P(ell(x - 0.45, y - 0.4, 0.35, 0.22), { fill: SN, 'fill-opacity': 0.85 }, 'wm-shine')]
}
export default function render() {
  const lobes = [ell(7.9, 15.7, 4.4, 4.9), ell(16.1, 15.7, 4.4, 4.9), ell(12, 15.8, 5, 5.2)]
  const out = [['defs', {}, GR()], ...ground(12, 21.4, 9.2)]
  // handle (behind), lollipop + candies inside
  out.push(S('M5.4 13C4.6 4.2 19.4 4.2 18.6 13', HANDLE, 1, {}, 'wm-k'), S('M6.3 9C7.6 6.3 10 5.5 12 5.5', SN, 0.35, { 'stroke-opacity': 0.55 }, 'wm-shine'))
  out.push(P(ell(12, 10.5, 4.9, 1.35), { fill: FACE }, 'wm-k'))
  out.push(S('M13.4 10.6L15.1 5.8', SN, 0.6, {}, 'wm-k'), S('M13.6 10.6L15.3 5.8', SH, 0.25, { 'stroke-opacity': 0.25 }, 'wm-k'))
  out.push(P(ell(15.3, 4.9, 2.2), { fill: PINK }, 'wm-k'), P(ell(15.3, 4.9, 2.2), { fill: u(0) }, 'wm-k'),
    S('M15.3 4.9A0.6 0.6 0 0 1 15.9 5.5A1.2 1.2 0 0 1 14.7 6.6A1.8 1.8 0 0 1 13.5 4.6A2 2 0 0 1 15.4 2.9', SN, 0.45, { 'stroke-opacity': 0.9 }, 'wm-k'))
  out.push(...wrapped(9.6, 8.9, YEL, -0.35), ...wrapped(12.6, 9.2, TEAL, 0.3))
  // pumpkin body: back lobes, front lobe, creases, light
  out.push(P(wall(lobes[0] + lobes[1]), { fill: ORANGE }, 'wm-k'), P(wall(lobes[0] + lobes[1]), { fill: SH, 'fill-opacity': 0.28 }, 'wm-k'))
  for (const d of lobes.slice(0, 2)) out.push(P(d, { fill: ORANGE }, 'wm-k'), P(d, { fill: u(0) }, 'wm-k'))
  out.push(P(lobes[2], { fill: SH, 'fill-opacity': 0.12 }, 'wm-k'))
  out.push(...solid(lobes[2], ORANGE, 'wm-k', 0, 0.2, 0.15))
  // front lip of the rim over the candies
  out.push(S('M7.3 10.6A4.8 1.3 0 0 0 16.7 10.6', ORANGE, 1, {}, 'wm-k'), S('M7.8 10.9A4.4 1.1 0 0 0 16.2 10.9', SN, 0.35, { 'stroke-opacity': 0.5 }, 'wm-shine'))
  // jack-o-lantern face
  out.push(P('M9.3 13.9L10.4 12.2L11.3 13.9Z M12.7 13.9L13.6 12.2L14.7 13.9Z', { fill: FACE }, 'wm-k'))
  out.push(P('M8.9 15.6C10.2 16.2 13.8 16.2 15.1 15.6C14.8 17.7 13.5 18.6 12 18.6C10.5 18.6 9.2 17.7 8.9 15.6Z', { fill: FACE }, 'wm-k'))
  out.push(P('M11.3 16.1H12.7V16.9H11.3Z', { fill: ORANGE }, 'wm-k'))
  out.push(S('M5.2 13.2C4.9 14.6 5 16 5.6 17.2', SN, 0.6, { 'stroke-opacity': 0.6 }, 'wm-shine'), S('M8.6 11.8C8 12.3 7.6 12.8 7.4 13.4', SN, 0.5, { 'stroke-opacity': 0.55 }, 'wm-shine'))
  return out
}
