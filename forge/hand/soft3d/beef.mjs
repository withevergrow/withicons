// forge/hand/soft3d/beef.mjs — a raw ribeye steak seen from above: a rounded cut with a creamy fat rim, red meat with pink
// marbling and a round bone with marrow near one end, lit from the upper left. Replaces the blue can-like cylinder.
// Roles: meat c1, fat c2, deep meat c3, marbling c4. Motion: steak wm-k, marbling wm-deco.
const N = 'beef'
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const f = n => +(+n).toFixed(2)
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
// move an absolute path; wall() stacks a few moved copies into the body's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.35 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// face light from the upper left (0), a diagonal tone (1)
const GR = (...k) => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.5), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
].filter((_, i) => !k.length || k.includes(i))
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls, g = 0, extra = {}) => [P(wall(d), { fill: c, ...extra }, cls), P(wall(d), { fill: SH, 'fill-opacity': 0.28, ...extra }, cls), P(d, { fill: c, ...extra }, cls), P(d, { fill: u(g), ...extra }, cls)]
const C1 = v('c1', '#D33B4E'), C2 = v('c2', '#F7E1D7'), C3 = v('c3', '#8B1E2E'), C4 = v('c4', '#F0B5B4')
const FAT = 'M4.6 7.2C7 3.9 12.4 3 16.6 4.4C20.6 5.8 22.4 9.6 21.4 13.4C20.4 17.6 16.4 20.2 11.7 20.2C7 20.2 3 17.9 2.3 13.9C1.9 11.3 3 9.2 4.6 7.2Z'
const MEAT = 'M5.9 8C7.9 5.4 12.3 4.7 15.9 5.9C19.2 7 20.4 10 19.6 13C18.8 16.3 15.6 18.4 11.8 18.4C8 18.4 4.8 16.7 4.2 13.6C3.8 11.5 4.6 9.6 5.9 8Z'
export default function render() {
  const out = [['defs', {}, GR()], ...ground(12, 21.4, 9)]
  out.push(P(wall(FAT, 0.5, 0.75, 4), { fill: C3 }, 'wm-k'), P(wall(FAT, 0.5, 0.75, 4), { fill: SH, 'fill-opacity': 0.25 }, 'wm-k'))
  out.push(P(FAT, { fill: C2 }, 'wm-k'), P(FAT, { fill: u(1) }, 'wm-k'))
  out.push(P(MEAT, { fill: C1 }, 'wm-k'), P(MEAT, { fill: u(0) }, 'wm-k'))
  // marbling
  for (const d of ['M12.5 7.4C14 8.4 14.4 10 16.4 10.4', 'M10.4 13.6C12.2 13.2 13.4 14.4 15.6 14.2', 'M14.8 12C16 11.6 17 12.2 18 11.8', 'M7.6 14.6C8.4 15.6 9.6 16 10.6 16.2'])
    out.push(S(d, C4, 0.7, { 'stroke-opacity': 0.9 }, 'wm-deco'))
  // the bone
  out.push(P(ell(8.6, 10.2, 2.35), { fill: SH, 'fill-opacity': 0.25 }, 'wm-k'))
  out.push(P(ell(8.4, 9.9, 2.2), { fill: C2 }, 'wm-k'), P(ell(8.4, 9.9, 2.2), { fill: u(0) }, 'wm-k'))
  out.push(P(ell(8.55, 10.05, 0.95), { fill: C4 }, 'wm-k'), P(ell(8.55, 10.05, 0.95), { fill: SH, 'fill-opacity': 0.15 }, 'wm-k'))
  // light
  out.push(S('M4.2 9.2C6.3 5.9 10.3 4.6 13.8 4.7', SN, 0.6, { 'stroke-opacity': 0.75 }, 'wm-shine'))
  out.push(S('M6.8 9.6C7.6 8.3 9 7.8 10.3 8.1', SN, 0.45, { 'stroke-opacity': 0.4 }, 'wm-shine'))
  return out
}
