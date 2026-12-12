// forge/hand/anime/hockey.mjs - an ice hockey stick: a gold wooden shaft with a sky grip tape at the top, a curved blade
// with ink tape wraps resting on a pale ice line, and a black puck right beside the blade (the puck nudges).
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

export default function render(icon) {
  const blade = k.path('M9.8 15.4 L12.2 16.8 L10.6 19.6 C10.2 20.4 9.4 20.8 8.6 20.8 H3.6 C2.6 20.8 2.2 19.6 3 19 C3.4 18.7 3.9 18.6 4.4 18.6 H8.2 Z')
  return compose([
    k.surf(k.rr(2, 21, 22, 22.2, 0.6), 'edge', { shine: 'none', ol: 0.35, shade: 0 }),
    k.surf(k.seg(17.6, 2.4, 10.4, 16.4, 2.4), 'c3', { shine: 'none' }),
    k.surf(k.clip(k.seg(17.6, 2.4, 10.4, 16.4, 2.4), k.rect(0, 0, 24, 6.4)), 'c1', { shine: 'none', ol: 0.35, cast: false }),
    k.surf(blade, 'c3', { shine: 'none' }),
    k.ink([[[4.6, 18.8], [4.6, 20.6]], [[6, 18.8], [6, 20.6]], [[7.4, 18.8], [7.4, 20.6]]], { w: 0.5, taper: false, shift: 0 }),
    k.shine(k.seg(16.4, 4.6, 12.6, 11.6, 0.5)),
    k.surf(k.unite(k.ellipse(16.4, 19.2, 3, 1.1), k.rect(13.4, 18.2, 19.4, 19.2), k.ellipse(16.4, 18.2, 3, 1.1)), 'ink', { part: 'a', shine: 'none', ol: 0.3, inkRim: false }),
    k.paint(k.ellipse(16.4, 18.2, 2.4, 0.7), 'c1', { part: 'a', op: 0.6 }),
    k.ink([{ pts: k.ellipse(16.4, 18.2, 2.75, 0.9)[0], closed: true }, 'M13.65 18.6 V19.2 C13.65 19.8 15 20.1 16.4 20.1 C17.8 20.1 19.15 19.8 19.15 19.2 V18.6'], { w: 0.3, role: 'edge', taper: false, shift: 0, part: 'a', op: 0.8 }),
  ], { seed: icon.name })
}
