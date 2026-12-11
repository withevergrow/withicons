// forge/hand/anime/beef.mjs - a bone-in steak: a rose meat cut with a cream fat edge along its top, two dark seared
// grill bars and cream marbling, and a cream bone with a knuckle end sticking out lower left (it read as a snail before).
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { c1: '#E8566A', c2: '#FFF1E4', c3: '#A3283E' }
export default function render(icon) {
  const outer = k.path('M5.6 10.6 C5.6 6.4 9 4 12.8 4.4 C15 4.6 16.4 5.6 18.2 5.6 C20.6 5.6 22 7.8 21.8 10.8 C21.6 15.6 17.8 18.8 13 18.8 C8.4 18.8 5.6 15 5.6 10.6 Z')
  const meat = k.path('M7.4 11.2 C7.4 8.4 9.8 6.8 12.6 7 C14.8 7.2 16.2 8 18 8 C19.6 8 20.2 9.4 20 11 C19.8 14.6 16.8 17 13 17 C9.6 17 7.4 14.4 7.4 11.2 Z')
  const ops = [
    k.tube([[[8.6, 15.2], [4.4, 19.2]]], 'c2', { w: 1.9, shade: 0 }),
    k.surf(k.join(k.circle(3.2, 18.4, 1.45), k.circle(5.2, 20.4, 1.45)), 'c2', { shine: 'none', shade: 0.5 }),
    k.surf(outer, 'c2', { shine: 'none', shade: 0.9 }),
    k.surf(meat, 'c1', { shineSize: 0.8, ol: 0.22, cast: false, shade: 0.7 }),
    k.paint(k.join(k.rot(k.pill(10.4, 8.8, 17.4, 10.3), 24, 13.9, 9.55), k.rot(k.pill(10.6, 12.6, 17.6, 14.1), 24, 14.1, 13.35)), 'c3', { op: 0.9 }),
    k.ink(['M9 14.4 C9.8 15.2 10.8 15.5 11.6 15.3', 'M16.6 15.2 C17.4 14.8 18 14.2 18.4 13.4'], { role: 'c2', w: 0.7, shift: 0 }),
  ]
  return compose(ops, { seed: icon.name, hex })
}
