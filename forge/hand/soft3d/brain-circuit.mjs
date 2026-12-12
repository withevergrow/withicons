// forge/hand/soft3d/brain-circuit.mjs — a pink brain seen from above, two plump hemispheres split by a clear central
// fissure with curling gyri, and thin teal circuit traces running out of its right side to round solder nodes.
// Replaces the lumpy red blob whose folds and nodes merged. Roles (neural-pink palette): brain c1, folds c3,
// circuit c2. Motion: the brain wm-k (pulses), the traces and nodes wm-a (fill in as signals).
const N = 'brain-circuit'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls) => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, extra, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
// a polygon (points), wound like ell() so overlapping pieces in one d union under nonzero
const poly = (pts, w = -1) => { const a = pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0)
  const q = a * w < 0 ? [...pts].reverse() : pts; return 'M' + q.map(p => `${f(p[0])} ${f(p[1])}`).join('L') + 'Z' }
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
const solid = (d, c, cls, g = 0, dx, dy) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': 0.28 }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
const C1 = v('c1', '#F28DB8'), C2 = v('c2', '#3DD6D0'), C3 = v('c3', '#B83280')
// the left hemisphere, a lobed outline from the top of the fissure round to its foot; the right one mirrors it
const HL = 'M9.6 4.3C8.4 3.1 5.9 3.3 5.1 5.1C3.2 5.5 2.4 7.6 3.1 9.3C2 10.7 2.2 13.1 3.5 14.1C3.1 16 4.4 17.9 6.3 18.1C7.1 19.6 9 20 9.6 19.1Z'
const mirror = (d, cx) => d.replace(/([MLC])([^MLCZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).map(Number).map((x, i) => i % 2 ? x : 2 * cx - x).map(f).join(' '))
// the brain sits a little small and to the left, so the traces have room to run out to their nodes
const sc = d => d.replace(/([MLC])([^MLCZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).map(Number).map((x, i) => i % 2 ? 11.7 + (x - 11.7) * 0.87 : 2.4 + (x - 2.4) * 0.87).map(f).join(' '))
const HR = sc(mirror(HL, 10.25))
const GL0 = 'M4.6 8.4C5.6 8.6 6.4 7.9 6.5 6.9M3.9 12.1C5.2 12.3 6.3 11.4 6.2 10.1C7.3 10.2 8.4 9.7 8.4 8.3M5.2 16.1C6.2 15.7 6.6 14.7 6.4 13.9C7.4 14 8.4 13.4 8.5 12.1M7.8 18.3C7.9 17.5 8.4 16.9 9 16.7'
const GL = sc(GL0) + sc(mirror(GL0, 10.25)), HL1 = sc(HL)
export default function render() {
  const out = [['defs', {}, [
    ['radialGradient', { id: id(0), cx: 0.35, cy: 0.28, r: 0.9 }, [stop(0, SN, 0.5), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.28)]],
  ]], ...ground(11.4, 21.2, 8.8)]
  // circuit traces behind the brain, leaving its right side for the nodes
  const TR = 'M14.4 7.6H16.9L18.9 5.6M15.4 11.7H19.6M14.4 15.8H16.9L18.9 17.8'
  out.push(S(TR, SH, 1.05, { 'stroke-opacity': 0.25 }, 'wm-a'), S(TR, C2, 0.8, {}, 'wm-a'))
  for (const [x, y] of [[19.8, 4.7], [20.85, 11.7], [19.8, 18.7]]) {
    out.push(P(ell(x + 0.2, y + 0.25, 1.25), { fill: SH, 'fill-opacity': 0.3 }, 'wm-a'))
    out.push(P(ell(x, y, 1.25), { fill: C2 }, 'wm-a'), P(ell(x, y, 1.25), { fill: u(0) }, 'wm-a'))
    out.push(P(ell(x, y, 0.5), { fill: SN, 'fill-opacity': 0.9 }, 'wm-a'))
  }
  // the hemispheres: a deep fissure behind, then each lobe as a solid
  out.push(P(wall(HL1 + HR, 0.4, 0.5), { fill: C3 }, 'wm-k'))
  out.push(P(sc(poly([[9.4, 4.6], [11.1, 4.6], [11.1, 19.2], [9.4, 19.2]])), { fill: C3 }, 'wm-k'))
  for (const d of [HL1, HR]) out.push(P(d, { fill: C1 }, 'wm-k'), P(d, { fill: u(0) }, 'wm-k'))
  // gyri: soft folds in deep pink
  out.push(S(GL, C3, 0.75, { 'stroke-opacity': 0.75 }, 'wm-k'))
  // studio light on the upper left lobes
  out.push(S(sc('M3.9 8.2C3.8 6.9 4.6 5.9 5.7 5.7'), SN, 0.7, { 'stroke-opacity': 0.8 }, 'wm-shine'))
  out.push(S(sc('M11.9 5.2C12.6 4.5 13.6 4.3 14.4 4.6'), SN, 0.55, { 'stroke-opacity': 0.6 }, 'wm-shine'))
  return out
}
