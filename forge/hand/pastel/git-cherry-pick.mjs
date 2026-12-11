// forge/hand/pastel/git-cherry-pick.mjs — the pastel cherry-pick: a lavender main branch with a peach commit and the newly picked blush commit, a blush source commit (A) on a short upper branch, and a butter arrow (S) carrying it down onto the main line.
import * as Prim from '../../styles/_pastel-prim.mjs'
import * as Kit from '../../styles/_pastel-kit.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, paintEntries, swatch } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const finish = (E, names, glint = true, extra = {}) => { for (const e of E) if (e.mode !== 'ink' && e.mode !== 'shine' && e.mode !== 'shade') e.rim = 0.8; return paintEntries(E, { hues: { ...deeper(names), ...extra }, glint }) }


export default function render(icon) {
  const { seg2, stroke, circle, join } = Prim
  const R = 3, r = 1.15
  const E = entriesOf([
    ['lavender@K', seg2(2.25, 18, 21.75, 18, 2.75)],
    ['lavender.flat@A', seg2(2.25, 5.75, 5.5, 5.75, 2.25)],
    ['peach@K', circle(6, 18, 2.6)],
    ['blush@K', circle(16.5, 18, R)],
    ['paper.well@K', circle(6, 18, r), circle(16.5, 18, r)],
    ['blush@A', circle(6.5, 5.75, R)],
    ['paper.well@A', circle(6.5, 5.75, r)],
    ['butter.flat@S', join(stroke('M10.75 5.75 H13.5 A3 3 0 0 1 16.5 8.75 V12', 2.5), Kit.chevron(16.5, 12.5, 90, 3.6, 2.5))],
  ], icon)
  return finish(E, ['lavender', 'peach', 'blush', 'butter'])
}
