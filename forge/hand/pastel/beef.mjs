// forge/hand/pastel/beef.mjs — the pastel meat on the bone: a round rosy cut of meat with a cream fat rim and a cream
// bone sticking out with two round knobs, plus soft marbling; the generated beef was a yellow oval that read as a lemon.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, swatch, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const hue = (base, deep, ink) => ({ base, deep, ink, rim: mix(base, deep, 0.9), light: mix(base, '#FFFFFF', 0.62) })

const meat = hue('#FFA9B6', '#E77488', '#A83A52')
const fat = hue('#FFF0E4', '#E9B79F', '#B4613D')

export default function render(icon) {
  const { circle, ellipse, rot, seg2, unite, stroke } = Prim
  const c = [9.75, 14.25]
  const outer = rot(ellipse(c[0], c[1], 7.75, 6.25), -40, ...c)
  const inner = rot(ellipse(c[0] - 0.4, c[1] + 0.3, 6.3, 4.8), -40, c[0] - 0.4, c[1] + 0.3)
  const bone = unite(seg2(13.5, 10.5, 18.75, 5.25, 2.6), circle(18.4, 3.6, 1.85), circle(20.4, 5.6, 1.85))
  const E = entriesOf([
    ['peach@K', bone],
    ['peach@K', outer],
    ['blush@K', inner],
    ['ink@K', stroke('M5.5 15.75 C7.25 14.5 8.5 15.75 10.5 13.5', 0.9), stroke('M8.75 18.75 C10.5 17.5 11.5 18 13.25 15.75', 0.9)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink') e.rim = 0.8
  return paintEntries(E, { hues: { peach: fat, blush: meat }, roles: { blush: 'c1', peach: 'c2' }, glint: true })
}
