// forge/hand/pastel/avatar-person-wheelchair.mjs — the pastel wheelchair avatar: a round smiling head with brown hair, a
// sky-shirt body seated on a lavender chair, and a big filled lavender wheel with a paper face and hub in front, plus a
// small caster; the generated one was a near-black outline with a thin disconnected wheel.
import * as Prim from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, swatch, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (names, t = 0.85) => Object.fromEntries(names.map(n => [n, { ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) }]))
const hue = (base, deep, ink) => ({ base, deep, ink, rim: mix(base, deep, 0.9), light: mix(base, '#FFFFFF', 0.62) })

const skin = hue('#F3D1B5', '#BF9579', '#55372E')
const hair = hue('#8C6A52', '#5F4535', '#3B2A20')
const cloth = hue('#B7D6FA', '#7DAEEA', '#3F70B2')
const blush = { ...HUES.blush, rim: mix(HUES.blush.base, HUES.blush.deep, 0.9) }

export default function render(icon) {
  const P = Prim
  const hc = [10.75, 5], hr = 3.6
  const crown = P.unite(P.circle(hc[0], hc[1], hr + 0.35), P.ellipse(hc[0] + 0.5, hc[1] - 3, 3.4, 1.7))
  const fringe = P.clip(crown, P.path('M5 0 H17 V4.1 C16 4.2 15.2 3.7 14.8 3.1 C13 3.9 10.6 3.7 9 2.8 C8.6 3.9 7.8 4.5 6.6 4.7 H5 Z'))
  const torso = P.unite(P.seg2(10.5, 10.25, 10.75, 13.25, 4.75), P.seg2(10.75, 13.5, 16.25, 13.5, 3.25), P.seg2(16.5, 13.5, 17.25, 18.25, 2.75), P.rr(16, 17.5, 20.5, 19.5, [1, 1.75, 1, 1]))
  const W = [9, 17]
  const E = entriesOf([
    ['lavender.flat@K', P.bar([[6.75, 9.25], [6.75, 15], [14.5, 15]], 1.75), P.bar([[14.5, 15], [17.75, 21]], 1.5)],
    ['sky@K', torso],
    ['peach@K', P.circle(hc[0], hc[1], hr)],
    ['butter@K', fringe],
    ['blush.flat@K', P.ellipse(8.5, 6.6, 0.75, 0.5), P.ellipse(13, 6.6, 0.75, 0.5)],
    ['ink@K', P.ellipse(9.4, 5.4, 0.65, 0.85), P.ellipse(12.1, 5.4, 0.65, 0.85)],
    ['ink@K', P.stroke('M10.05 7.2 C10.5 7.85 11.1 7.85 11.55 7.2', 0.7)],
    ['lavender@K', P.circle(W[0], W[1], 4.75)],
    ['paper.well@K', P.circle(W[0], W[1], 2.85)],
    ['lavender.flat@K', P.circle(W[0], W[1], 1.05), P.circle(18.25, 20.75, 1.4)],
  ], icon)
  for (const e of E) if (e.mode !== 'ink') e.rim = 0.8
  return paintEntries(E, {
    hues: { peach: skin, butter: hair, sky: cloth, blush, lavender: { ...HUES.lavender, rim: mix(HUES.lavender.base, HUES.lavender.deep, 0.9) } },
    roles: { peach: 'c1', butter: 'c2', lavender: 'c3', sky: 'c4', blush: 'accent' }, glint: true,
  })
}
