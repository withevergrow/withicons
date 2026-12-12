// forge/hand/luxe/bug-off.mjs — a whole sapphire bug (head, shell with its wing seam, six legs and feelers) kept solid, with a slim ruby slash set over it in its gold bezel and moat (the generated slash cut the bug into fragments).
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_luxe-core.mjs'
import { TUNE } from '../../styles/_luxe-tune.mjs'

// a fill is a path string or a ready region set (rings of points)
function prep(name, G) {
  const paths = G.paths.map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate, subs: parsePath(p.d) }))
  const fills = G.fills.map(f => {
    if (typeof f !== 'string') return { d: '', subs: f.map(r => ({ pts: r, closed: true })), set: f }
    const subs = parsePath(f); return { d: f, subs, set: setOf(subs.map(x => x.pts)) }
  })
  const cutouts = G.cutouts.map(d => ({ d, subs: parsePath(d) }))
  const lines = paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id })))
  return { name, paths, fills, cutouts, lines }
}

TUNE['bug-off'] = { wk: 1.5, ws: 1.55, cut: 0.9 }

const SHELL = 'M12 8.75 C14.75 8.75 16.5 11.25 16.5 14.25 C16.5 17.75 14.5 20.5 12 20.5 C9.5 20.5 7.5 17.75 7.5 14.25 C7.5 11.25 9.25 8.75 12 8.75 Z'
const HEAD = 'M14.4 7.25 A2.4 2.4 0 1 0 9.6 7.25 A2.4 2.4 0 1 0 14.4 7.25 Z'
const G = {
  paths: [
    { d: SHELL, plate: 'K' }, { d: HEAD, plate: 'K' },
    { d: 'M7.5 12.25 L4.25 10.75 M7.5 15.25 H3.75 M8.25 18.25 L5 20 M16.5 12.25 L19.75 10.75 M16.5 15.25 H20.25 M15.75 18.25 L19 20 M10.75 5.25 L9.5 3 M13.25 5.25 L14.5 3', plate: 'K' },
    { d: 'M3.5 3.5 L20.5 20.5', plate: 'S' },
  ],
  fills: [SHELL, HEAD],
  cutouts: ['M12 10.5 V19'],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
