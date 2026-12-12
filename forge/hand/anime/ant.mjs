// forge/hand/anime/ant.mjs - a coral ant in side view walking right: a big round abdomen, a small thorax and a round
// head joined in one chain, three thick bent legs, two elbowed antennae and a catch-lit eye (head and antennae wiggle).
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

export default function render(icon) {
  return compose([
    k.ink([[[11.2, 14.4], [8.6, 16.6], [6.8, 20.4]], [[12.4, 14.8], [12.4, 17.6], [11, 20.6]], [[13.6, 14.4], [16, 16.8], [17.4, 20.2]]], { w: 1.25, taper: 0.5 }),
    k.surf(k.ellipse(6.6, 13, 4.6, 3.7, -12), 'accent', { shineSize: 0.8 }),
    k.paint(k.join(k.arc(6.6, 13, 2.2, 300, 420, 0.45), k.arc(6.6, 13, 3.6, 305, 410, 0.45)), 'shadow', { op: 0.35 }),
    k.surf(k.ellipse(12.4, 12.9, 2.3, 1.8, -8), 'accent', { shine: 'dot', shineSize: 0.45 }),
    k.ink([[[17.4, 9.2], [16.8, 5.6], [19, 3.2]], [[18.8, 9.6], [20, 6.6], [22.2, 5.6]]], { w: 0.85, taper: 0.6, part: 'a' }),
    k.surf(k.circle(17.4, 11.6, 2.9), 'accent', { part: 'a', shine: 'dot', shineSize: 0.5 }),
    k.paint(k.ellipse(18.4, 11, 0.6, 0.8), 'ink', { part: 'a' }),
    k.shine(k.circle(18.25, 10.7, 0.24)),
    k.ink([[[19.6, 13.2], [20.6, 13.6]]], { w: 0.6, taper: false, part: 'a' }),
  ], { seed: icon.name })
}
