// forge/hand/coquette/roller-coaster.mjs — a roller coaster: a rose track over a tall hill and a smaller one on thin gold supports, a blush cart with a pearl wheel cresting the big hill, a cream ground rail; replaces a thick tube track that read as a letter M or a sprout.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const T = [[1.4, 18.6], [4.2, 3.6], [8.2, 3.6], [11, 13.6], [12.6, 19], [15.6, 19], [17.4, 12.6], [18.6, 8.6], [21, 8.4], [22.6, 10.4]]
function bez(p0, p1, p2, p3, t) { const m = 1 - t; return [m * m * m * p0[0] + 3 * m * m * t * p1[0] + 3 * m * t * t * p2[0] + t * t * t * p3[0], m * m * m * p0[1] + 3 * m * m * t * p1[1] + 3 * m * t * t * p2[1] + t * t * t * p3[1]] }
const pts = []
for (const s of [0, 3, 6]) for (let i = 0; i <= 24; i++) pts.push(bez(T[s], T[s + 1], T[s + 2], T[s + 3], i / 24))
const yAt = x => { let b = pts[0]; for (const p of pts) if (Math.abs(p[0] - x) < Math.abs(b[0] - x)) b = p; return Math.round(b[1] * 10) / 10 }
const D = 'M' + T[0].join(' ') + ' C' + T.slice(1, 4).map(p => p.join(' ')).join(' ') + ' C' + T.slice(4, 7).map(p => p.join(' ')).join(' ') + ' C' + T.slice(7).map(p => p.join(' ')).join(' ')
export default function render() {
  const sup = [3.2, 9.6, 18, 21.4].map(x => 'M' + x + ' 20.4 V' + yAt(x)).join(' ')
  return paint([[
    k.wire(sup, 0.75, { plate: 'K' }),
    k.wire('M3.2 16 L9.6 11.6 M18 12 L21.4 16.4', 0.6, { plate: 'K' }),
    k.cream(k.pill(1.2, 19.8, 22.8, 21.4), { ow: 0.4 }),
    k.rose(k.tube(D, 1.4), { plate: 'K', ow: 0.4 }),
    k.body(k.rr(3.4, 2.4, 9, 5.4, [1.4, 1.4, 0.6, 0.6]), { plate: 'S' }),
    k.pearl(4.8, 5.8, 0.75, { plate: 'S' }),
    k.pearl(7.6, 5.8, 0.75, { plate: 'S' }),
  ]].flat(Infinity).filter(Boolean))
}
