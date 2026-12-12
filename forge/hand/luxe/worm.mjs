// forge/hand/luxe/worm.mjs — a plump sapphire enamel earthworm wriggling in an S with polished gold ring bands along its body and a raised round head with an engraved eye (the generated squiggle read as a noodle).
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_luxe-core.mjs'
import { TUNE } from '../../styles/_luxe-tune.mjs'

function prep(name, G) {
  const paths = G.paths.map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate, subs: parsePath(p.d) }))
  const fills = G.fills.map(d => { const subs = parsePath(d); return { d, subs, set: setOf(subs.map(x => x.pts)) } })
  const cutouts = G.cutouts.map(d => ({ d, subs: parsePath(d) }))
  const lines = paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id })))
  return { name, paths, fills, cutouts, lines }
}

TUNE['worm'] = { wk: 3.8, wa: 1.1, aFront: true }

// one cubic per span; gold bands are short cross strokes laid across the body at even steps
const SPANS = [[[2, 18.5], [4.5, 18.5], [5.5, 12.5], [9, 12.5]], [[9, 12.5], [12.5, 12.5], [12, 18], [15.5, 18]], [[15.5, 18], [18.5, 18], [19, 14], [19, 10]]]
const f = v => Math.round(v * 100) / 100
const bez = ([a, b, c, d], t) => { const u = 1 - t; return [0, 1].map(k => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]) }
const band = (s, t, h = 0.7) => { const p = bez(s, t), q = bez(s, Math.min(1, t + 0.01)), r = bez(s, Math.max(0, t - 0.01))
  const dx = q[0] - r[0], dy = q[1] - r[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L
  return `M${f(p[0] + nx * h)} ${f(p[1] + ny * h)} L${f(p[0] - nx * h)} ${f(p[1] - ny * h)}` }
const BODY = 'M' + SPANS[0][0].join(' ') + SPANS.map(s => ' C' + s.slice(1).map(p => p.join(' ')).join(' ')).join('')
const BANDS = [[0, 0.55], [1, 0.1], [1, 0.6], [2, 0.25]].map(([i, t]) => band(SPANS[i], t)).join(' ')
const HEAD = 'M21.75 8.25 A2.75 2.75 0 1 1 16.25 8.25 A2.75 2.75 0 1 1 21.75 8.25 Z'
const G = {
  paths: [{ d: BODY, plate: 'K' }, { d: HEAD, plate: 'K' }, { d: BANDS, plate: 'A' }],
  fills: [HEAD],
  cutouts: ['M20.6 7.5 A0.6 0.6 0 1 1 19.4 7.5 A0.6 0.6 0 1 1 20.6 7.5 Z'],
}

export default function render(icon) {
  return build(prep(icon.name, G))
}
