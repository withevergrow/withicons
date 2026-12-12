// forge/hand/chrome/certificate.mjs: a whole chrome paper sheet with three engraved text lines and a rosette seal at
// the bottom right as a bright accent jewel, two ribbon tails hanging below it. The generated version cut the sheet
// away round the seal. Model and paint from _chrome-core.mjs; only the geometry is drawn here.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { model, layers, emit } from '../../styles/_chrome-core.mjs'

function skeleton(name, parts, cuts = []) {
  const paths = parts.map((p, i) => ({ id: "p" + i, d: p.d, plate: p.plate || "K", subs: parsePath(p.d) }))
  const fills = parts.filter(p => p.fill).map(p => { const subs = parsePath(p.d); return { d: p.d, subs, set: setOf(subs.map(s => s.pts)) } })
  const cutouts = cuts.map(d => ({ d, subs: parsePath(d) }))
  return { name, paths, fills, cutouts, lines: paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate || "K", pathId: p.id }))) }
}

const SHEET = 'M5.5 2.5H18.5A1.5 1.5 0 0 1 20 4V19.5A1.5 1.5 0 0 1 18.5 21H5.5A1.5 1.5 0 0 1 4 19.5V4A1.5 1.5 0 0 1 5.5 2.5Z'
const TEXT = 'M7.5 6.5H16.5M7.5 9.75H16.5M7.5 13H11'
const SEAL = 'M18.75 15A2.75 2.75 0 1 1 13.25 15A2.75 2.75 0 1 1 18.75 15Z'
const RIBBONS = 'M14.5 17.5L13.5 22M17.5 17.5L18.5 22'

export default function render(icon) {
  const name = (icon && icon.name) || 'certificate'
  const Ls = layers(model(skeleton(name, [
    { d: SHEET, plate: 'K', fill: true },
    { d: TEXT, plate: 'K' },
    { d: RIBBONS, plate: 'A' },
    { d: SEAL, plate: 'S', fill: true },
  ], [TEXT])))
  for (const L of Ls.list) if (!L.cls) L.cls = 'wm-k'
  return emit(Ls, name, 0)
}
