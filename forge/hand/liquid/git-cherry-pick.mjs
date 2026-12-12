// forge/hand/liquid/git-cherry-pick.mjs — two clear-glass branch lines with commit beads; the picked commit on the right branch is coloured glass (wm-a) and an accent glass arrow (wm-s) carries it across into the main line.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_liquid-core.mjs'

// a prepared skeleton for the liquid glass model: [d, plate] centrelines, fill masses, cut-through cutouts
function glass(name, paths, fills = [], cutouts = []) {
  const ps = paths.map(([d, plate], i) => ({ id: 'p' + i, d, plate, subs: parsePath(d) }))
  return {
    name, paths: ps,
    lines: ps.flatMap(p => p.subs.map(s => ({ pts: s.pts, closed: s.closed, plate: p.plate, pathId: p.id }))),
    fills: fills.map(d => { const subs = parsePath(d); return { d, subs, set: setOf(subs.map(s => s.pts)) } }),
    cutouts: cutouts.map(d => ({ d, subs: parsePath(d) })),
  }
}
const circ = (x, y, r) => `M${x - r} ${y}A${r} ${r} 0 1 0 ${x + r} ${y}A${r} ${r} 0 1 0 ${x - r} ${y}Z`

const MAIN = 'M6 2.5 V21.5'
const BRANCH = 'M18 2.5 V21.5'
const PICK = circ(18, 6, 2.5)
export default function render(icon) {
  return build(glass((icon && icon.name) || 'git-cherry-pick', [
    [MAIN, 'K'], [BRANCH, 'K'], [circ(6, 6, 2), 'K'], [circ(6, 18, 2), 'K'], [circ(18, 18, 2), 'K'],
    [PICK, 'A'],
    ['M14.5 9 L9.5 14 M9.5 10 V14 H13.5', 'S'],
  ], [circ(6, 6, 2), circ(6, 18, 2), circ(18, 18, 2), PICK])) || []
}
