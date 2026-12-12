// forge/hand/rangoli/git-cherry-pick.mjs — cherry-pick: a source commit at the top left, one clean arrow carrying it down onto the main branch, where it lands as a glowing cherry with a stem and leaf beside the branch's own commit ring. Motion: arrow wm-s, cherry wm-a.
import { sparkle, disc } from '../../styles/_rangoli-motifs.mjs'
const N = 'git-cherry-pick'
import { col } from '../../styles/_rangoli-core.mjs'

const id = n => `wg-rangoli-${N}-${n}`, url = n => `url(#${id(n)})`
const st = (o, c) => ['stop', { offset: o, 'stop-color': c }]
const r2 = v => Math.round(v * 100) / 100
// the same path dropped by dy (absolute M L C Q H V Z only): the thin depth lip under a shape
const sh = (d, dy = 0.6) => d.replace(/([MLCQHVZ])([^MLCQHVZ]*)/g, (m, c, a) => {
  const n = a.trim() ? a.trim().split(/[\s,]+/).map(Number) : []
  return c + n.map((v, i) => (c === 'V' || (c !== 'H' && i % 2)) ? r2(v + dy) : v).join(' ')
})
const ln = (d, stroke, w, cls, more = {}) => ['path', { d, fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: cls, ...more }]
const glow = (cx, cy, r) => ['radialGradient', { id: id(0), cx, cy, r, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c1')), st(0.3, col('c1')), st(1, col('c2'))]]
const second = ['linearGradient', { id: id(1), x1: 4, y1: 3, x2: 20, y2: 21, gradientUnits: 'userSpaceOnUse' }, [st(0, col('c3')), st(1, col('c4'))]]
const LIP = { fill: col('shadow'), 'fill-opacity': 0.45, class: 'wm-shadow' }
const SHINE = { 'stroke-opacity': 0.7 }

const cherry = (dy = 0) => disc(16, r2(16.4 + dy), 3.3)

export default function render() {
  return [
    ['defs', {}, [glow(14.6, 14.6, 5.6), second]],
    // the main branch with its own commit
    ln('M2.6 17.4H5M8 17.4H21.4', url(1), 1.9, 'wm-k'),
    ['circle', { cx: 6.5, cy: 17.4, r: 1.6, fill: 'none', stroke: url(1), 'stroke-width': 1.9, class: 'wm-k' }],
    // the source commit up on the other branch
    ['circle', { cx: 5.6, cy: 5.8, r: 2.2, fill: url(0), class: 'wm-a' }],
    // one clean arrow carrying it down
    ln('M8.8 5.8H10.6C12.4 5.8 13.2 6.6 13.2 8.4V11.4M11.3 9.6L13.2 11.5L15.1 9.6', col('c4'), 1.7, 'wm-s'),
    // the cherry on the main line, stem and leaf
    ['path', { d: cherry(0.6), ...LIP }],
    ln('M16.3 13.2C16.6 11.6 17.6 10.4 19.4 9.8', col('shadow'), 1.1, 'wm-a'),
    ['path', { d: 'M19.2 9.9C19.2 8.2 20.4 7.2 22 7.4C21.9 9 20.8 10 19.2 9.9Z', fill: url(1), class: 'wm-a' }],
    ['path', { d: cherry(), fill: url(0), class: 'wm-a' }],
    ln('M14.1 15.1C14.4 14.4 14.9 14 15.5 13.8', col('shine'), 0.6, 'wm-shine', { 'stroke-opacity': 0.8 }),
  ]
}
