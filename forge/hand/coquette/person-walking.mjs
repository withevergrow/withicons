// forge/hand/coquette/person-walking.mjs — a chunky walker mid-stride in pinks: a blush head with a small bow, a thick rounded torso, the far arm and far leg in rose behind, the near arm swinging forward against the near leg striding back; replaces a thin stick figure with a bow for a head and a gold arm.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([[
    k.rose(k.tube('M12.4 8.8 L10 11.2 L8.8 13.8', 2.3), { plate: 'K' }),
    k.rose(k.tube('M11.6 13.4 L13.8 16.8 L14.8 20.8', 2.8), { plate: 'K' }),
    k.body(k.tube('M12.8 7.8 L11.6 13.4', 4)),
    k.body(k.tube('M11.4 13.6 L9.4 17.2 L7 20.4', 2.8)),
    k.body(k.tube('M12.6 8.6 L15.2 11.2 L17.4 12', 2.3)),
    k.body(k.disc(13.4, 4, 2.4)),
    k.bow(15.4, 2.2, 0.42, 20),
  ]].flat(Infinity).filter(Boolean))
}
