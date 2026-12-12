// forge/hand/pastel/nutcracker.mjs — the toy nutcracker reduced to four reads: a tall sky shako with a butter plume
// and band, a peach face with a big paper moustache over a square jaw, and a red coat with a lavender belt and butter
// buckle; replaces a crowded figure whose face and hat details merged at 24px.
import * as P from '../../styles/_pastel-prim.mjs'
import { entriesOf } from '../../styles/_pastel-compose.mjs'
import { HUES, swatch, paintEntries } from '../../styles/_pastel-paint.mjs'

const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => '#' + hx(a).map((c, i) => Math.round(c + (hx(b)[i] - c) * t).toString(16).padStart(2, '0')).join('').toUpperCase()
const deeper = (n, t = 0.85) => ({ ...HUES[n], rim: mix(HUES[n].base, HUES[n].deep, t) })

export default function render(icon) {
  const E = entriesOf([
    ['blush@K', P.poly([[7.5, 15], [16.5, 15], [18, 22], [6, 22]], [1.5, 1.5, 1, 1])],
    ['lavender.flat@K', P.rr(6.5, 18.25, 17.5, 19.75, 0.6)],
    ['butter.flat@K', P.rr(10.75, 17.75, 13.25, 20.25, 0.6)],
    ['peach@K', P.rr(7.75, 7.5, 16.25, 15.5, [1, 1, 2.25, 2.25])],
    ['sky@K', P.rr(7.75, 2.25, 16.25, 8.5, [2.25, 2.25, 0.5, 0.5])],
    ['butter.flat@K', P.rr(7.25, 7.25, 16.75, 9, 0.75), P.circle(12, 4.75, 1.25)],
    ['ink@K', P.circle(10, 10.75, 0.85), P.circle(14, 10.75, 0.85), P.stroke('M9.75 14.75H14.25', 0.8)],
    ['paper.flat@K', P.path('M12 12.25 C13.25 11.5 15 11.5 16.25 12.25 C17 12.75 17.5 13.25 17.5 13.75 C16.5 13.5 15.5 14 14.5 14.25 C13.5 14.5 12.5 14 12 13.5 C11.5 14 10.5 14.5 9.5 14.25 C8.5 14 7.5 13.5 6.5 13.75 C6.5 13.25 7 12.75 7.75 12.25 C9 11.5 10.75 11.5 12 12.25 Z')],
  ], icon)
  for (const e of E) if (e.mode !== 'ink' && e.hue !== 'paper') e.rim = 0.8
  return paintEntries(E, {
    hues: {
      blush: { ...swatch('#FF9AA6', '#E25F72', '#A8344A'), rim: '#EC7787' },
      lavender: deeper('lavender'), butter: deeper('butter'), peach: deeper('peach'), sky: deeper('sky'),
    },
    glint: true,
  })
}
