// forge/hand/suite/git-cherry-pick.mjs — cherry-pick: a blue main branch with two commits, a picked commit drawn as an orange cherry on a stem lifted above it, and a violet curved arrow carrying it down into a new ringed commit; the generated drawing was dots on a line like git-merge.
import { col } from '../../styles/_suite-core.mjs'

const NAME = 'git-cherry-pick'
const id = n => `wg-suite-${NAME}-${n}`
const url = n => `url(#${id(n)})`
const stop = (offset, role, op) => ['stop', op == null ? { offset, 'stop-color': col(role) } : { offset, 'stop-color': col(role), 'stop-opacity': op }]
const lin = (n, x1, y1, x2, y2, stops) => ['linearGradient', { id: id(n), x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, stops]
const lipG = (n, role) => lin(n, 0, -40, 0, 80, [stop(0, role), stop(1, 'shadow')])
const sheenG = (n, x1, y1, x2, y2) => lin(n, x1, y1, x2, y2, [stop(0, 'shine', 0.3), stop(0.5, 'shine', 0), stop(0.5, 'shadow', 0), stop(1, 'shadow', 0.24)])
// shift an absolute path down by dy (for the depth lip)
const NY = { M: [1], L: [1], T: [1], H: [], V: [0], C: [1, 3, 5], S: [1, 3], Q: [1, 3], A: [6], Z: [] }
const NN = { M: 2, L: 2, T: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, A: 7, Z: 0 }
const down = (d, dy = 0.6) => d.replace(/([MLTHVCSQAZ])([^MLTHVCSQAZ]*)/g, (m, c, a) => {
  const v = (a.match(/-?(?:\d+\.?\d*|\.\d+)/g) || []).map(Number)
  if (NN[c]) for (let i = 0; i < v.length; i++) if (NY[c].includes(i % NN[c])) v[i] = Math.round((v[i] + dy) * 100) / 100
  return c + v.join(' ')
})
const r2 = v => Math.round(v * 100) / 100
// one suite plane: deep lip just below, the hue, then the sheen
const plane = (d, role, lip, sheen, cls = 'wm-k') => [
  ['path', { d: down(d), fill: url(lip), class: cls === 'wm-k' ? 'wm-shadow' : cls }],
  ['path', { d, fill: col(role), class: cls }],
  ['path', { d, fill: url(sheen), class: cls }],
]

const ARROW = 'M10 7.25C14.75 5.75 18.5 8 18.5 12.75'

export default function render() {
  return [
    ['defs', {}, [lipG(0, 'c1'), sheenG(1, 2, 15, 22, 21), lipG(2, 'accent'), sheenG(3, 3, 5, 9, 11)]],
    // main line and commits
    ['path', { d: down('M2.5 18H21.5'), stroke: url(0), 'stroke-width': 2, 'stroke-linecap': 'round', class: 'wm-shadow' }],
    ['path', { d: 'M2.5 18H21.5', stroke: col('c1'), 'stroke-width': 2, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['circle', { cx: 5.25, cy: 18.6, r: 2.4, fill: url(0), class: 'wm-shadow' }],
    ['circle', { cx: 11.75, cy: 18.6, r: 2.4, fill: url(0), class: 'wm-shadow' }],
    ['circle', { cx: 5.25, cy: 18, r: 2.4, fill: col('c1'), class: 'wm-k' }],
    ['circle', { cx: 11.75, cy: 18, r: 2.4, fill: col('c1'), class: 'wm-k' }],
    ['circle', { cx: 5.25, cy: 18, r: 2.4, fill: url(1), class: 'wm-k' }],
    ['circle', { cx: 11.75, cy: 18, r: 2.4, fill: url(1), class: 'wm-k' }],
    ['circle', { cx: 5.25, cy: 18, r: 0.85, fill: col('edge'), class: 'wm-k' }],
    ['circle', { cx: 11.75, cy: 18, r: 0.85, fill: col('edge'), class: 'wm-k' }],
    // the landed copy: a ringed commit
    ['circle', { cx: 18.5, cy: 18, r: 2.4, fill: col('tint'), class: 'wm-k' }],
    ['circle', { cx: 18.5, cy: 18, r: 1.85, stroke: col('accent'), 'stroke-width': 1.1, class: 'wm-k' }],
    // arrow
    ['path', { d: ARROW, stroke: col('c2'), 'stroke-width': 1.5, 'stroke-linecap': 'round', class: 'wm-a' }],
    ['path', { d: 'M16.5 11L18.5 13.25L20.5 11', stroke: col('c2'), 'stroke-width': 1.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'wm-a' }],
    // the cherry: stem, leaf, fruit
    ['path', { d: 'M6.5 6C6.75 4.5 7.5 3.25 8.75 2.5', stroke: col('c3'), 'stroke-width': 1, 'stroke-linecap': 'round', class: 'wm-s' }],
    ['path', { d: 'M8.5 2.75C9.5 1.75 11.25 1.75 11.75 2.5C10.75 3.5 9.5 3.5 8.5 2.75Z', fill: col('c3'), class: 'wm-s' }],
    ['circle', { cx: 6, cy: 8.6, r: 3, fill: url(2), class: 'wm-s' }],
    ['circle', { cx: 6, cy: 8, r: 3, fill: col('accent'), class: 'wm-s' }],
    ['circle', { cx: 6, cy: 8, r: 3, fill: url(3), class: 'wm-s' }],
    ['circle', { cx: 4.9, cy: 7, r: 0.75, fill: col('shine'), 'fill-opacity': 0.6, class: 'wm-shine' }],
  ]
}
