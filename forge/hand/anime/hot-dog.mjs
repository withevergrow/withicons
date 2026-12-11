// forge/hand/anime/hot-dog.mjs - a hot dog tipped slightly up to the right: a warm golden bun cradling a red-pink sausage
// whose rounded ends poke out both sides (plate A, it shuffles), with a gold mustard zigzag along the top.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { c1: '#F6B457', c2: '#F2576C' }
const R = s => k.rot(s, -18, 12, 12)
export default function render(icon) {
  const zig = Array.from({ length: 9 }, (_, i) => [5.6 + i * 1.6, i % 2 ? 9.9 : 8.7])
  const ops = [
    k.surf(R(k.pill(3.6, 6.6, 20.4, 13.6)), 'c1', { shine: 'none', shade: 0.6 }),
    k.surf(R(k.pill(1.8, 7.6, 22.2, 11.6)), 'c2', { part: 'a', shineSize: 0.7 }),
    k.ink([{ pts: zig.map(p => R([[p]])[0][0]) }], { role: 'c3', w: 0.85, part: 'a', shift: 0 }),
    k.surf(R(k.path('M3 11.2 H21 C21 15.2 18.4 17.6 15 17.6 H9 C5.6 17.6 3 15.2 3 11.2 Z')), 'c1', { shineSize: 0.8 }),
  ]
  return compose(ops, { seed: icon.name, hex })
}
