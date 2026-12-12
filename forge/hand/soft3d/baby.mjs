// forge/hand/soft3d/baby.mjs — a baby's face: a big round peach head with a high forehead and the features set low,
// one curl of hair on top, little ears, sleepy closed-eye smiles, rosy cheeks and a pink pacifier. Replaces the
// orange smiley coin. Roles (peachy-cheeks palette): skin c1, skin shade and nose c2, hair c3, pacifier c4,
// cheeks + pacifier button accent, eyes ink. Motion: the whole head wm-k (rocks like a cradle).
const N = 'baby'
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
const C1 = v('c1', '#FFD7B5'), C2 = v('c2', '#F4A582'), C3 = v('c3', '#8B5A3C'), C4 = v('c4', '#FFB3C1'), AC = v('accent', '#FF8FA3'), INK = v('ink', '#3B2416')
const CX = 12, CY = 12.3, R = 8.5
export default function render() {
  const out = [['defs', {}, [
    ['radialGradient', { id: id(0), cx: 0.36, cy: 0.3, r: 0.82 }, [stop(0, SN, 0.5), stop(0.36, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.26)]],
    ...GR(1),
  ]], ...ground(12.3, 21.5, 8.4)]
  // ears behind the head
  for (const s of [-1, 1]) {
    out.push(...solid(ell(CX + s * 8.3, 13.4, 1.7, 1.9), C1, 'wm-k', 1, 0.3, 0.35))
    out.push(P(ell(CX + s * 8.45, 13.5, 0.75, 0.95), { fill: C2, 'fill-opacity': 0.7 }, 'wm-k'))
  }
  // the head
  out.push(P(wall(ell(CX, CY, R), 0.4, 0.5), { fill: C2 }, 'wm-k'))
  out.push(P(ell(CX, CY, R), { fill: C1 }, 'wm-k'), P(ell(CX, CY, R), { fill: u(0) }, 'wm-k'))
  // the curl of hair on top
  const CURL = 'M11.4 4.2C10.6 2.6 12.2 1.4 13.5 2.2C14.5 2.9 14.1 4.3 13 4.1C12.4 4 12.4 3.3 12.9 3.2'
  out.push(S(mv(CURL, 0.12, 0.15), SH, 1.25, { 'stroke-opacity': 0.25 }, 'wm-k'), S(CURL, C3, 1.1, {}, 'wm-k'))
  // sleepy closed eyes
  out.push(S('M7.6 12.6Q8.9 14 10.2 12.6M13.8 12.6Q15.1 14 16.4 12.6', INK, 0.85, {}, 'wm-k'))
  // rosy cheeks and a button nose
  out.push(P(ell(7.4, 15.4, 1.45, 1) + ell(16.6, 15.4, 1.45, 1), { fill: AC, 'fill-opacity': 0.45 }, 'wm-k'))
  out.push(P(ell(12, 14.6, 0.65, 0.45), { fill: C2 }, 'wm-k'))
  // the pacifier: shield, button and ring
  out.push(S('M10.75 18.9A1.4 1.4 0 1 0 13.25 18.9', AC, 0.75, {}, 'wm-k'))
  out.push(...solid(ell(12, 17.3, 2.4, 1.3), C4, 'wm-k', 1, 0.2, 0.3))
  out.push(P(ell(12, 17.3, 0.85, 0.7), { fill: AC }, 'wm-k'))
  out.push(S('M10.3 16.9Q11 16.3 11.9 16.25', SN, 0.4, { 'stroke-opacity': 0.75 }, 'wm-shine'))
  // studio highlight on the forehead
  out.push(S('M6.2 8.7C7.1 6.8 8.6 5.6 10.4 5.1', SN, 0.9, { 'stroke-opacity': 0.75 }, 'wm-shine'))
  return out
}
