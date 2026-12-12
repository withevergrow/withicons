// forge/hand/pastel/octopus.mjs — the pastel octopus: a round blush head with dark eyes and rosy cheeks over four plump tentacles (A) in the same body colour, curling out at their tips, with paper sucker dots.
import * as Prim from '../../styles/_pastel-prim.mjs'
import * as Kit from '../../styles/_pastel-kit.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries, swatch } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names, glint = true, extra = {}) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shine' && e.mode !== 'shade') e.rim = 0.8; return paintEntries(E, { hues: { ...deeper(names), ...extra }, glint }) }


export default function render(icon) {
  const { ellipse, circle, stroke, flipX, join } = Prim
  const W = 2.6
  const outer = stroke('M8.25 12 C6.5 15 3.5 15.5 3.25 18.25 C3 20.25 5.5 21 6.5 19.5', W)
  const inner = stroke('M10.25 13.5 C10.5 16.5 9 18 9.75 21', W)
  const suck = join(circle(4.5, 17, 0.5), circle(9.85, 17.75, 0.5))
  const E = entriesOf([
    ['blush@A', outer, flipX(outer), inner, flipX(inner)],
    ['paper.flat@A', suck, flipX(suck)],
    ['cut', ellipse(12, 9, 7.5, 6.9)],
    ['blush@K', ellipse(12, 9, 6.6, 6)],
    ['ink@K', ellipse(9.75, 10, 0.95, 1.25), ellipse(14.25, 10, 0.95, 1.25)],
  ], icon)
  return finish(E, ['blush'])
}
