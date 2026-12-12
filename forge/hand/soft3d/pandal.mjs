// forge/hand/soft3d/pandal.mjs — a festival pandal: a red tent canopy rising to a peak with a gold finial, a cream
// scalloped valance with gold dots along its front, two gold pillars on a low cream plinth and a gold bell lamp
// hanging in the middle. Replaces the brown roof with a tangled pattern and thin legs. Roles (pandal palettes):
// canopy + inner shade c1, gold c2, cream c3. Motion: the structure wm-k, the valance + lamp wm-a (they sway).
const N = 'pandal'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// an ellipse turned by deg (baked: an arc with an x-axis rotation, no transform)
const rell = (x, y, rx, ry, deg) => { const t = deg * Math.PI / 180, c = Math.cos(t) * rx, s = Math.sin(t) * rx
  return `M${q(x - c, y - s)}A${f(rx)} ${f(ry)} ${f(deg)} 1 0 ${q(x + c, y + s)}A${f(rx)} ${f(ry)} ${f(deg)} 1 0 ${q(x - c, y - s)}Z` }
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.35 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// face light from the upper left (0), a diagonal tone (1)
const GR = () => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
]
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls, g = 0, dx, dy, sh = 0.28) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': sh }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
const pol = (cx, cy, r, deg) => { const t = deg * Math.PI / 180; return [cx + r * Math.cos(t), cy + r * Math.sin(t)] }
const C1 = v('c1', '#C62828'), C2 = v('c2', '#FFC107'), C3 = v('c3', '#FFFDF5')
export default function render() {
  const out = [['defs', {}, GR()], ...ground(12.3, 21.4, 9.8)]
  // the shaded inside between the pillars
  out.push(P('M5 10.6H19V19.2H5Z', { fill: C1, 'fill-opacity': 0.28 }, 'wm-k'), P('M5 10.6H19V19.2H5Z', { fill: SH, 'fill-opacity': 0.18 }, 'wm-k'))
  // plinth
  out.push(...solid('M2.6 19.6C2.6 19.1 2.9 18.8 3.4 18.8H20.6C21.1 18.8 21.4 19.1 21.4 19.6V20.4C21.4 20.9 21.1 21.1 20.6 21.1H3.4C2.9 21.1 2.6 20.9 2.6 20.4Z', C3, 'wm-k', 1, 0.3, 0.35, 0.3))
  // pillars with a capital and a base
  for (const x of [5, 19]) {
    out.push(...solid(`M${q(x - 0.85, 10.8)}H${f(x + 0.85)}V${f(18.9)}H${f(x - 0.85)}Z`, C2, 'wm-k', 1, 0.3, 0.2))
    out.push(...solid(`M${q(x - 1.35, 17.9)}H${f(x + 1.35)}V${f(19)}H${f(x - 1.35)}Z`, C2, 'wm-k', 1, 0.2, 0.2))
  }
  // the bell lamp on its chain
  out.push(S('M12 11.4V13.2', C2, 0.4, {}, 'wm-a'))
  out.push(...solid('M12 13C13.1 13 13.6 13.9 13.6 15V15.6H10.4V15C10.4 13.9 10.9 13 12 13Z', C2, 'wm-a', 0, 0.25, 0.3))
  out.push(P(ell(12, 16.2, 0.45), { fill: C1 }, 'wm-a'))
  // canopy roof: concave sweep up to the peak
  const ROOF = 'M1.6 10.2C4.8 9.6 8.6 7.4 11.2 3.8C11.6 3.3 12.4 3.3 12.8 3.8C15.4 7.4 19.2 9.6 22.4 10.2C22.8 10.3 22.8 11 22.4 11H1.6C1.2 11 1.2 10.3 1.6 10.2Z'
  out.push(...solid(ROOF, C1, 'wm-k', 0, 0.35, 0.45, 0.3))
  // gold stripes running down the canopy
  out.push(S('M12 4.2L8.4 10.6M12 4.2L15.6 10.6M12 4.2V10.6', C2, 0.5, { 'stroke-opacity': 0.85 }, 'wm-k'))
  // finial
  out.push(...solid(ell(12, 2.8, 0.95), C2, 'wm-k', 0, 0.2, 0.25))
  // scalloped valance with gold dots
  let VAL = 'M2.6 10.6H21.4V12.2'
  for (let x = 21.4; x > 2.7; x -= 2.35) VAL += `A1.175 1.175 0 0 1 ${q(x - 2.35, 12.2)}`
  VAL += 'Z'
  out.push(...solid(VAL, C3, 'wm-a', 1, 0.25, 0.35, 0.22))
  out.push(P(Array.from({ length: 8 }, (_, i) => ell(3.775 + i * 2.35, 12.35, 0.42)).join(''), { fill: C2 }, 'wm-a'))
  out.push(S('M2.8 11H21.2', C2, 0.5, {}, 'wm-a'))
  // studio highlight on the canopy
  out.push(S('M3.6 9.6C6.2 8.6 8.6 7 10.4 5', SN, 0.6, { 'stroke-opacity': 0.55 }, 'wm-shine'))
  return out
}
