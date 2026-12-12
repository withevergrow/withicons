// forge/hand/soft3d/git-graph.mjs — a commit graph in the git family's tube-and-bead voice: an orange main lane with three commits and a purple side branch that leaves the top commit, carries its own commit and merges back into the bottom one; replaces the muddy yellow beads on a black wire.
const N = 'git-graph'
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
const C = v('c1', '#F5A524'), C2 = v('c2', '#8A66DE')
// main lane on the left (three commits), side lane on the right (one commit) that branches off the top commit and
// merges back into the bottom one
const MAIN = [[6, 4.6], [6, 12], [6, 19.4]], SIDE = [[18, 12]], R = 2.4
const LANE_K = 'M6 4.6V19.4'
const LANE_A = 'M6 4.6C6 9.5 18 7.1 18 12C18 16.9 6 14.5 6 19.4'
// a tube: thickness, body, top-left gloss
const tube = (d, cls, C) => [
  S(mv(d, 0.3, 0.4), C, 1.9, {}, cls), S(mv(d, 0.3, 0.4), SH, 1.9, { 'stroke-opacity': 0.3 }, cls),
  S(d, C, 1.9, {}, cls), S(mv(d, -0.3, -0.3), SN, 0.5, { 'stroke-opacity': 0.45 }, 'wm-shine'),
]
const disc = ([x, y], cls, C) => [...solid(ell(x, y, R), C, cls), S(`M${f(x - 1.35)} ${f(y - 0.5)}A1.45 1.45 0 0 1 ${f(x - 0.4)} ${f(y - 1.4)}`, SN, 0.5, { 'stroke-opacity': 0.85 }, 'wm-shine')]
export default function render() {
  return [
    DEFS(0), ...ground(12, 21.7, 8),
    ...tube(LANE_A, 'wm-a', C2), ...SIDE.flatMap(p => disc(p, 'wm-a', C2)),
    ...tube(LANE_K, 'wm-k', C), ...MAIN.flatMap(p => disc(p, 'wm-k', C)),
  ]
}
