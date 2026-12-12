// forge/hand/coquette/snake.mjs — a blush snake resting in two stacked coils with rose stripes, its neck rising to a rounded head with an ink eye and a ribbon-red forked tongue, a tiny bow on the tail tip; replaces a fat S with no eye or tongue that read as a pipe or a 5.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const NECK = 'M12.2 16 C12.4 12.6 8.4 11.6 8.6 8.4 C8.8 5.6 11.6 4.6 13.8 5.2'

export default function render() {
  const neck = k.tube(NECK, 3)
  const stripes = k.inter(k.union(k.seg(9.6, 13.6, 7.2, 11.6, 0.9), k.seg(10.4, 6.2, 7.4, 6.4, 0.9), k.seg(13.2, 13.8, 10.8, 14.6, 0.9)), k.inset(neck, 0.5))
  return paint([[
    k.body(k.tube('M17.6 18.8 C19.4 18.6 20.6 17.6 21.2 16.2', 1.8)),
    k.body(k.ellipse(11.4, 18, 7.6, 3.4)),
    k.body(k.ellipse(11.6, 16.4, 5, 2.1)),
    k.fill(k.inter(k.union(k.seg(5.6, 16.6, 6.6, 20.8, 1), k.seg(16.8, 16.4, 16, 20.8, 1)), k.inset(k.ellipse(11.4, 18, 7.6, 3.4), 0.55)), 'c2'),
    k.body(neck),
    k.fill(stripes, 'c2'),
    k.body(k.ellipse(15.4, 5.6, 3.1, 2.2, 12)),
    k.fill(k.ellipse(16.2, 4.9, 0.6, 0.75), 'ink'),
    k.fill(k.disc(16.4, 4.65, 0.2), 'shine'),
    k.fill(k.tube('M18.2 6.6 L20.2 7.4 M20.2 7.4 L21.6 6.8 M20.2 7.4 L21.2 8.6', 0.7), 'c3', { plate: 'A' }),
    k.bow(20.8, 15.6, 0.38, -30),
  ]].flat(Infinity).filter(Boolean))
}
