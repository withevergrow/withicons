// forge/hand/anime/toaster.mjs - a rounded sky toaster with two toasted slices popping out of its dark top slots
// (plate A, they bounce), a coral lever in its track on the front, a gold browning dial and two little feet.
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { c2: '#F2B05E' }
export default function render(icon) {
  const slice = (x0, y0) => k.path('M' + x0 + ' ' + (y0 + 2.2) + ' C' + x0 + ' ' + y0 + ' ' + (x0 + 1.4) + ' ' + (y0 - 0.6) + ' ' + (x0 + 3) + ' ' + (y0 - 0.6) + ' C' + (x0 + 4.6) + ' ' + (y0 - 0.6) + ' ' + (x0 + 6) + ' ' + y0 + ' ' + (x0 + 6) + ' ' + (y0 + 2.2) + ' V12 H' + x0 + ' Z')
  const ops = [
    k.surf(k.rr(4.6, 18.8, 7.4, 21.4, [0, 0, 0.9, 0.9]), 'c1', { shine: 'none', ol: 0.4 }),
    k.surf(k.rr(16.6, 18.8, 19.4, 21.4, [0, 0, 0.9, 0.9]), 'c1', { shine: 'none', ol: 0.4 }),
    k.surf(slice(4.4, 4.6), 'c2', { part: 'a', shine: 'none', shade: 0.6 }),
    k.surf(slice(13.6, 5.8), 'c2', { part: 'a', shine: 'none', shade: 0.6 }),
    k.surf(k.rr(2.4, 9.6, 21.6, 20.2, 3.8), 'c1', { shineSize: 0.85 }),
    k.surf(k.pill(4, 10.6, 11.2, 12), 'ink', { inset: true, ol: 0, shine: 'none', shade: 0 }),
    k.surf(k.pill(12.8, 10.6, 20, 12), 'ink', { inset: true, ol: 0, shine: 'none', shade: 0 }),
    k.surf(k.circle(7.4, 15.8, 1.7), 'c3', { shine: 'dot', shineSize: 0.5, ol: 0.4 }),
    k.surf(k.pill(17.1, 13.4, 18.3, 18.4), 'ink', { inset: true, ol: 0, shine: 'none', shade: 0 }),
    k.surf(k.pill(15.6, 14.2, 19.8, 15.8), 'accent', { part: 'a', shine: 'none', ol: 0.4 }),
  ]
  return compose(ops, { seed: icon.name, hex })
}
