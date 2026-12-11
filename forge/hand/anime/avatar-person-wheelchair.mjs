// forge/hand/anime/avatar-person-wheelchair.mjs - a person seated in a wheelchair, side view facing right: round skin
// head with an eye and a hair cap swept back, coral top and trousers bent at the knee on a seat with a backrest, a
// chunky blue wheel with a cream hub, a footrest and a small front caster.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { c1: '#F9BB89', c2: '#6E4428', c3: '#4F311D', shadow: '#A9714C', c4: '#3F7FE0', accent: '#FF6F7F', tint: '#FFF5EC' }
export default function render(icon) {
  const head = k.circle(10.4, 4.5, 2.8)
  const ops = [
    // frame: backrest, seat, footrest, caster
    k.tube([[[4.6, 7.6], [4.6, 13.4], [15.6, 13.4], [18, 19.6], [20.6, 19.6]]], 'c4', { w: 1.3, shade: 0 }),
    k.surf(k.circle(18.8, 21.2, 1.1), 'ink', { shine: 'none', shade: 0, inkRim: false }),
    // body: torso, thigh, shin and a shoe
    k.surf(k.unite(k.rr(6.4, 7.8, 12.2, 13, [2.6, 2.4, 1, 1]), k.rr(7, 10.4, 17.2, 12.9, [1.2, 1.2, 1.2, 1.2]), k.rr(14.8, 10.6, 17.2, 18.6, [1, 1.2, 1, 1])), 'accent', { shineSize: 0.8 }),
    k.surf(k.rr(14.4, 17.8, 18.4, 19.4, [0.8, 1.2, 0.6, 0.6]), 'c2', { shine: 'none', shade: 0.4 }),
    // head and hair
    k.surf(head, 'c1', { shine: 'none', shade: 0.8 }),
    k.surf(k.clip(k.circle(10.2, 4.2, 3.1), k.poly([[5, 0], [14.5, 0], [14.5, 2.4], [11.2, 2.9], [9.2, 4.6], [8.6, 7.6], [5, 7.6]])), 'c2', { shine: 'dot', shineSize: 0.45, shade: 0.4, ol: 0.35, cast: false }),
    k.paint(k.ellipse(11.7, 4.6, 0.42, 0.62), 'ink'),
    k.paint(k.ellipse(12.2, 5.9, 0.6, 0.35), 'accent', { op: 0.55 }),
    // the big wheel
    k.surf(k.circle(8, 16.8, 4.9), 'c4', { shineSize: 0.85, rim: true }),
    k.paint(k.ring(8, 16.8, 3.4, 2.8), 'ink', { op: 0.55 }),
    k.surf(k.circle(8, 16.8, 1.35), 'tint', { shine: 'none', shade: 0, ol: 0.35, cast: false }),
  ]
  return compose(ops, { seed: icon.name, hex })
}
