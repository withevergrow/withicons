// forge/hand/coquette/ant.mjs — a red ant in side view: three satin segments, jointed wine legs, a bright eye and elbowed antennae
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([
    k.rose(k.tube('M10.8 13.4 L8 15.8 L6 20.8 M12.2 14 L11.6 17.4 L12 20.8 M13.6 13.4 L16.4 15.8 L18 20.8', 1.75), { plate: 'K' }),
    k.rose(k.tube('M18.2 8.4 L18.8 4.8 L21.8 3.2', 1.6)),
    k.rose(k.tube('M16.6 8.2 L15.2 4.6 L17 2.2', 1.6)),
    k.satin(k.ellipse(6.2, 10.9, 4.9, 3.7, -14), { plate: 'K' }),
    k.satin(k.ellipse(12.2, 12.4, 2.9, 2.2, 0), { plate: 'K' }),
    k.satin(k.disc(17.8, 10.6, 3.3), { plate: 'K' }),
    k.cream(k.disc(18.9, 10, 1.15), { ow: 0.3 }), k.ink(k.disc(19.1, 10.1, 0.55), 0),
  ].flat(Infinity).filter(Boolean))
}
