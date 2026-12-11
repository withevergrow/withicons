// forge/hand/coquette/lamp-ceiling.mjs — a pendant lamp: a rose ceiling canopy, a fine gold cord tied with a small bow, a blush flared shade with a lace hem, a cream bulb glowing under it and three gold glow ticks; replaces a dome with the bow on top and no ceiling mount that read as a jellyfish or a bell.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const SHADE = 'M12 8 C8.6 8 6.2 11 4.6 15 H19.4 C17.8 11 15.4 8 12 8 Z'

export default function render() {
  return paint([[
    k.rose(k.rr(8.4, 1.4, 15.6, 3.2, 0.9), { plate: 'K' }),
    k.wire('M12 3 V8.4', 1, { plate: 'K' }),
    k.lace('M5 15.1 H19', 0.65, { side: 1 }),
    k.cream(k.disc(12, 16.5, 2.1), { plate: 'A' }),
    k.body(k.path(SHADE)),
    k.rose(k.rr(10.5, 7.2, 13.5, 9.2, 0.8), { plate: 'K' }),
    k.fill(k.tube('M12 19.8 V21.6 M7.4 18.8 L6.2 20.4 M16.6 18.8 L17.8 20.4', 1.1), 'accent', { plate: 'A' }),
    k.bow(12, 5.4, 0.42, 0, { plate: 'K' }),
  ]].flat(Infinity).filter(Boolean))
}
