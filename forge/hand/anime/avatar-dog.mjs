// forge/hand/anime/avatar-dog.mjs - a puppy face: a gold round head with two darker floppy ears hanging each side,
// a cream snout with a big dark nose and smile, two catch-lit eyes (the A part blinks) and pink cheeks.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { c1: '#F2BE72', c2: '#A9672E', c3: '#FFF5EC', c4: '#3A2A3E', accent: '#FF8FA6' }
export default function render(icon) {
  const earL = k.path('M7.4 5.6 C5 5.2 2.8 6.6 2.6 9.6 C2.4 12.4 3 15.2 4.4 16.2 C5.6 17 6.8 15.6 7.2 13.8 L8.6 8.4 Z')
  const earR = k.flipX(earL)
  const ops = [
    k.surf(k.circle(12, 12.6, 7.3), 'c1', { shine: 'none', shade: 1.1 }),
    k.shine(k.arc(12, 12.6, 6.3, 210, 250, 0.9)),
    k.surf(earL, 'c2', { shine: 'none', shade: 0.6 }),
    k.surf(earR, 'c2', { shine: 'none', shade: 0.6 }),
    k.surf(k.ellipse(12, 16, 3.7, 2.9), 'c3', { shine: 'none', shade: 0.6, ol: 0.35, cast: false }),
    k.paint(k.join(k.ellipse(9.2, 11.6, 0.9, 1.15), k.ellipse(14.8, 11.6, 0.9, 1.15)), 'ink', { part: 'a' }),
    k.shine(k.join(k.circle(8.9, 11.1, 0.33), k.circle(14.5, 11.1, 0.33))),
    k.paint(k.join(k.ellipse(7.5, 14.6, 1, 0.6), k.ellipse(16.5, 14.6, 1, 0.6)), 'accent', { op: 0.6 }),
    k.surf(k.ellipse(12, 14.7, 1.7, 1.2), 'c4', { shine: 'dot', shineSize: 0.5, ol: 0.25, cast: false, shade: 0.4 }),
    k.ink(['M12 15.9 V16.8', 'M10.4 17 C11 17.8 11.6 17.6 12 16.8 C12.4 17.6 13 17.8 13.6 17'], { w: 0.6, taper: false }),
  ]
  return compose(ops, { seed: icon.name, hex })
}
