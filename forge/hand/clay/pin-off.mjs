// forge/hand/clay/pin-off.mjs — a violet clay pushpin standing upright (a round cap, a slim waist flaring into a wide
// collar, an orange needle below) crossed by one pink candy slash from top left to bottom right, like the other -off icons.
// The generated pin lay along the diagonal under the slash, so the two fused into one heavy lump at 24px; standing
// upright, the slash cuts the pin cleanly into two readable halves. Same model and light as the generator.
import { parsePath } from '../../kernel/geom.mjs'
import { setOf } from '../../kernel/bool.mjs'
import { build } from '../../styles/_clay-core.mjs'

// a skeleton in the shape the clay model expects: parts [{ d: centreline, f: fill outline, plate }]
function skeleton(name, parts) {
  const paths = parts.filter(p => p.d).map((p, i) => ({ id: 'p' + i, d: p.d, plate: p.plate || 'K', subs: parsePath(p.d) }))
  const fills = parts.filter(p => p.f).map(p => { const subs = parsePath(p.f); return { d: p.f, subs, set: setOf(subs.map(s => s.pts)) } })
  return { name, paths, fills, cutouts: [], lines: paths.flatMap(p => p.subs.map(x => ({ pts: x.pts, closed: x.closed, plate: p.plate, pathId: p.id }))) }
}

// cap, waist and collar as one exact outline
const PIN = 'M8.75 2H15.25A2 2 0 0 1 15.6 5.97L15 6.1V10.25L18.4 12.6A1.2 1.2 0 0 1 17.75 14.75H6.25A1.2 1.2 0 0 1 5.6 12.6L9 10.25V6.1L8.4 5.97A2 2 0 0 1 8.75 2Z'
const NEEDLE = 'M12 15.5V21'
const SLASH = 'M3 3L21 21'

export default function render(icon) {
  const name = (icon && icon.name) || 'pin-off'
  return build(skeleton(name, [
    // inner K loops (closed, so they are not creases; hidden in the fill) so the body keeps its own clay, not the slash's
    { d: 'M9.5 4H14.5V4.05ZM12 5.5V11H12.05ZM8.75 13.25H15.25V13.3Z', f: PIN, plate: 'K' },
    { d: NEEDLE, plate: 'A' },
    { d: SLASH, plate: 'S' },
  ]))
}
