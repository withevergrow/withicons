// forge/hand/gothic/git-cherry-pick.mjs: cherry-pick in git-merge's voice: two glazed stone branch lines with rose-window
// commits; the ruby commit (A) on the left branch is copied along one gilt arc arrow (S) into a ruby commit on the right.
import { G as g } from '../../styles/_gothic-kit.mjs'
import { paint } from '../../styles/_gothic-paint.mjs'

const RAD = Math.PI / 180, r2 = v => Math.round(v * 100) / 100
const channel = (lines, w = 2.4, role = 'c2') => [
  g.stone(g.stroke(lines, w)),
  g.glass(g.stroke(lines, Math.max(0.7, w - 1.45)), role, { outline: 0.2, glint: false, glow: 0.3 }),
]
function nodes(list, r = 3, plate = 'K') {
  const byRole = new Map()
  for (const [x, y, role] of list) { if (!byRole.has(role)) byRole.set(role, []); byRole.get(role).push([x, y]) }
  const out = []
  for (const [role, pts] of byRole) {
    const spokes = pts.flatMap(([x, y]) => [0, 60, 120].map(a => { const c = Math.cos(a * RAD) * r, s = Math.sin(a * RAD) * r; return [[r2(x - c), r2(y - s)], [r2(x + c), r2(y + s)]] }))
    out.push(g.glass(g.union(...pts.map(([x, y]) => g.circle(x, y, r - 0.7))), role, { tracery: spokes, glint: false, glow: 0.24, plate }))
  }
  out.push(g.stone(g.union(...list.map(([x, y]) => g.ring(x, y, r - 0.55, 1.1))), { thin: true, plate }))
  return out
}

export default function render() {
  const arc = [[9.2, 11.4], [11.6, 11.2], [13.6, 11.7], [15.1, 12.6]]
  return paint([
    ...channel([[[6, 4.8], [6, 19.2]], [[18, 4.8], [18, 17.6]]]),
    ...nodes([[6, 4.8, 'c4'], [6, 19.2, 'c4'], [18, 4.8, 'c4']]),
    ...nodes([[18, 17.6, 'c1']]),
    ...nodes([[6, 12, 'c1']], 3, 'A'),
    g.gilt(g.union(g.stroke(arc, 1.3), g.spear(14.7, 12.3, 48, 0.8)), { plate: 'S', thin: true }),
  ].flat(Infinity).filter(Boolean))
}
