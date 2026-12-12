// forge/hand/anime/avatar-koala.mjs - a koala face: grey-blue round head, big fluffy round ears with pale inners,
// a large dark oval nose, sleepy half-lidded eyes (the A part blinks) and pink cheeks.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { c1: '#A3B3CC', c2: '#F4F0FA', c4: '#3A3560', accent: '#FF8FA6' }
export default function render(icon) {
  const ear = (cx, s) => k.unite(k.circle(cx, 8.4, 3.7), k.circle(cx + s * 2.2, 5.6, 1.3), k.circle(cx - s * 0.9, 5, 1.2), k.circle(cx + s * 2.9, 8.6, 1.2))
  const ops = [
    k.surf(ear(5.2, -1), 'c1', { shine: 'none', shade: 0.6 }),
    k.surf(ear(18.8, 1), 'c1', { shine: 'none', shade: 0.6 }),
    k.paint(k.join(k.circle(5.4, 8.7, 2), k.circle(18.6, 8.7, 2)), 'c2', { op: 0.95 }),
    k.surf(k.ellipse(12, 13.9, 7.4, 7), 'c1', { shine: 'none', shade: 1.1 }),
    k.shine(k.arc(12, 13.9, 6.3, 205, 248, 0.9)),
    k.paint(k.join(k.ellipse(8.6, 12.7, 0.85, 0.75), k.ellipse(15.4, 12.7, 0.85, 0.75)), 'ink', { part: 'a' }),
    k.ink(['M7.4 12.2 C8 11.8 9.2 11.8 9.8 12.2', 'M14.2 12.2 C14.8 11.8 16 11.8 16.6 12.2'], { w: 0.7, part: 'a', shift: 0 }),
    k.paint(k.join(k.ellipse(6.9, 15.6, 1.05, 0.65), k.ellipse(17.1, 15.6, 1.05, 0.65)), 'accent', { op: 0.6 }),
    k.surf(k.ellipse(12, 15, 2.1, 2.8), 'c4', { shine: 'dot', shineSize: 0.55, ol: 0.3, cast: false, shade: 0.5 }),
    k.ink('M10.9 18.8 C11.5 19.3 12.5 19.3 13.1 18.8', { w: 0.6 }),
  ]
  return compose(ops, { seed: icon.name, hex })
}
