// forge/hand/clay/git-merge.mjs — a violet clay merge graph as a Y: two commit nodes side by side at the top whose
// branches curve in and join one stem that runs down into a single node at the bottom (the git-branch family's nodes,
// tubes and light). The generated drawing fused three big nodes and two short tubes into one lump, so neither the two
// branches nor the join read; here the nodes are smaller and set apart, and the merge is the obvious Y.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_clay-core.mjs'

// a skeleton in the shape the clay model expects: parts [{ d: centreline, f: fill outline, plate }]
function skeleton(name, parts, cuts = []) {
  const paths = parts.filter(p => p.d).map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  const fills = parts.filter(p => p.f).map(p => { const subs = parsePath(p.f); return { d: p.f, subs, set: setOf(subs.map(s => s.pts)) } })
  const cutouts = cuts.map(d => ({ d, subs: parsePath(d) }))
  return { name, paths, fills, cutouts, lines: paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id }))) }
}
const disc = (x, y, r) => `M${x - r} ${y}A${r} ${r} 0 1 0 ${x + r} ${y}A${r} ${r} 0 1 0 ${x - r} ${y}Z`

// nodes: filled discs (a small closed ring inside each keeps the tube from swelling them)
const NODES = [[5.9, 5.9], [18.1, 5.9], [12, 18.1]]
const R = 3.9
// branches: each top node curves in to the join, then one stem runs down to the bottom node
const LEFT = 'M5.9 9C5.9 12 12 11.5 12 14'
const RIGHT = 'M18.1 9C18.1 12 12 11.5 12 14'
const STEM = 'M12 14V15'

export default function render(icon) {
  const name = (icon && icon.name) || 'git-merge'
  return build(skeleton(name, [
    ...NODES.map(([x, y]) => ({ d: disc(x, y, 0.4), f: disc(x, y, R), plate: 'K' })),
    { d: LEFT, plate: 'K' },
    { d: RIGHT, plate: 'K' },
    { d: STEM, plate: 'K' },
  ]))
}
