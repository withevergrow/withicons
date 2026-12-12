// forge/hand/soft3d/flag-checkered.mjs — a chequered racing flag waving from a gold pole: a soft cloth of 5 x 3 black and
// white squares following the wave, folds shaded light and dark, a gold ball on the pole top. Replaces the generated red
// flag whose checks did not read, on a thin grey pole. Roles: dark squares c1, light squares c2, pole accent.
// Motion: the cloth is the body (wm-k, sways about 5 8.5), the pole wm-a (sways about its foot).
const N = 'flag-checkered'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
const rr = (x, y, w, h, r) => `M${q(x + r, y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${q(x + w, y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${q(x + w - r, y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${q(x, y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${q(x + r, y)}Z`
// move an absolute path (M L H V C Q A Z) by dx, dy; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQHVA])([^MLCQHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.6, dy = 0.7, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const out = []
// an extruded solid: its wall (colour + shade), the face, the face light (gradient g, -1 for none)
function blk(d, col, o = {}) {
  const { dx = 0.6, dy = 0.7, n = 3, g = 0, cls = 'wm-k', ws = 0.32, rule } = o
  const ex = rule ? { 'fill-rule': rule } : {}
  if (dx || dy) { const W = wall(d, dx, dy, n); out.push(P(W, { fill: col, ...ex }, cls), P(W, { fill: SH, 'fill-opacity': ws, ...ex }, cls)) }
  out.push(P(d, { fill: col, ...ex }, cls))
  if (g >= 0) out.push(P(d, { fill: url(g), ...ex }, cls))
}
const ln = (d, col, w, op = 1, cls = 'wm-k', cap = 'round') => out.push(P(d, { fill: 'none', stroke: col, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': cap, 'stroke-linejoin': 'round' }, cls))
const light = (d, w = 0.55, op = 0.7, cls = 'wm-shine') => ln(d, SN, w, op, cls)
const dark = (d, w = 0.55, op = 0.25, cls = 'wm-k') => ln(d, SH, w, op, cls)
const fillp = (d, col, op = 1, cls = 'wm-k', rule) => out.push(P(d, { fill: col, ...(op < 1 ? { 'fill-opacity': op } : {}), ...(rule ? { 'fill-rule': rule } : {}) }, cls))
const ground = (x, y, rx, ry = 1.3) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].forEach(([k, o]) => fillp(ell(x, y, rx * k, ry * k), SH, o, 'wm-shadow'))
// a ball: cast shade, body, round light, a specular
function ball(x, y, r, col, cls = 'wm-k', spec = true) {
  fillp(ell(x + r * 0.12, y + r * 0.18, r), SH, 0.22, cls)
  fillp(ell(x, y, r), col, 1, cls); fillp(ell(x, y, r), url(1), 1, cls)
  if (spec) fillp(ell(x - r * 0.38, y - r * 0.42, r * 0.24, r * 0.17), SN, 0.75, 'wm-shine')
}
// shared light: 0 diagonal face light, 1 round (ball) light, 2 cylinder (left to right), 3 top to bottom
const defs = () => { const used = JSON.stringify(out); return ['defs', {}, [
  ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.42), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['radialGradient', { id: id(1), cx: 0.34, cy: 0.28, r: 0.8 }, [stop(0, SN, 0.6), stop(0.42, SN, 0.04), stop(0.75, SH, 0.06), stop(1, SH, 0.34)]],
  ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SH, 0.06), stop(0.2, SN, 0.45), stop(0.45, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.32)]],
  ['linearGradient', { id: id(3), x1: 0, y1: 0, x2: 0, y2: 1 }, [stop(0, SN, 0.45), stop(0.5, SN, 0), stop(1, SH, 0.22)]],
].filter(g => used.includes(`#${g[1].id})`))] }
const C1 = v('c1', '#2E3038'), C2 = v('c2', '#F5F5F5'), PO = v('accent', '#E3A92B')
const X0 = 5.6, W = 15.4, Y0 = 3.8, H = 9.4, CO = 5, RO = 3
// a point of the cloth: u across (0..1), w down (0..1), the wave lifting the middle and dropping the end
const at = (u, w) => [X0 + W * u, Y0 + H * w + 1.15 * Math.sin(Math.PI * 2 * u * 0.95) * (0.55 + 0.45 * u) + 0.6 * u]
const seg = (u0, u1, w, k = 4) => Array.from({ length: k }, (_, i) => { const p = at(u0 + (u1 - u0) * (i + 1) / k, w); return `L${q(p[0], p[1])}` }).join('')
const quad = (u0, u1, w0, w1, k) => { const a = at(u0, w0), c = at(u1, w1); return `M${q(a[0], a[1])}${seg(u0, u1, w0, k)}L${q(c[0], c[1])}${seg(u1, u0, w1, k)}Z` }
// fold light: bright where the cloth faces up-left, dark in the troughs
export default function render() {
  out.length = 0
  ground(10.6, 21.3, 6.2, 1.1)
  // the pole: a gold rod with a ball on top
  const POLE = rr(4, 3.4, 1.7, 18.2, 0.85)
  fillp(mv(POLE, 0.35, 0.3), SH, 0.25, 'wm-a')
  fillp(POLE, PO, 1, 'wm-a'); fillp(POLE, url(2), 1, 'wm-a')
  // the cloth: a light base with its thickness, then the dark squares
  const CLOTH = quad(0, 1, 0, 1, 20)
  blk(CLOTH, C2, { dx: 0.35, dy: 0.5, g: -1, ws: 0.35 })
  const sq = []
  for (let r = 0; r < RO; r++) for (let c = 0; c < CO; c++) if ((r + c) % 2 === 0) sq.push(quad(c / CO, (c + 1) / CO, r / RO, (r + 1) / RO, 4))
  fillp(sq.join(''), C1)
  fillp(CLOTH, url(4))
  dark(`M${q(...at(0, 1))}${seg(0, 1, 1, 20)}`, 0.45, 0.3)
  light(`M${q(...at(0.02, 0))}${seg(0.02, 0.32, 0, 6)}`, 0.5, 0.8)
  fillp(mv(ell(4.85, 3.05, 1.35), 0.25, 0.35), SH, 0.22, 'wm-a')
  ball(4.85, 3, 1.35, PO, 'wm-a')
  const D = defs()
  D[2].push(['linearGradient', { id: id(4), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.3), stop(0.12, SN, 0.12), stop(0.3, SH, 0.22), stop(0.5, SN, 0.05), stop(0.7, SN, 0.28), stop(0.92, SH, 0.2), stop(1, SH, 0.26)]])
  return [D, ...out]
}
