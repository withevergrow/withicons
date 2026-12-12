// forge/hand/pastel/droplet-off.mjs — the pastel droplet-off: one whole sky water drop crossed by a slim blush slash (S) in a narrow moat that stops just past the drop, so the drop keeps its silhouette.
import * as Prim from '../../styles/_pastel-prim.mjs'
import * as Kit from '../../styles/_pastel-kit.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries, swatch } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names, glint = true, extra = {}) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shine' && e.mode !== 'shade') e.rim = 0.8; return paintEntries(E, { hues: { ...deeper(names), ...extra }, glint }) }


export default function render(icon) {
  const { drop, seg2, clip } = Prim
  const E = entriesOf([
    ['sky@K', drop(12, 14.5, 7, 12, 2, 0.9)],
    ['shade.sky@K', clip(seg2(5.75, 6.75, 19.75, 20.75, 2.4), drop(12, 14.5, 7, 12, 2, 0.9))],
    ['blush@S', seg2(4.75, 4.75, 19.75, 19.75, 2.4)],
  ], icon)
  return finish(E, ['sky', 'blush'])
}
