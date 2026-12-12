// forge/hand/coquette/fire-extinguisher.mjs — a ribbon-red extinguisher: a rounded cylinder with a cream label band, a bold gold valve head with a rose lever, a rose hose arcing to a rose nozzle, and a small bow on the pin; replaces a cylinder whose handle and nozzle were lost.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([[
    k.fill(k.tube('M13.4 6.6 C17.6 6.6 19.4 8.4 19.4 12 V15', 1.4), 'c3', { plate: 'A' }),
    k.rose(k.rr(18, 14.4, 20.8, 19.4, [0.6, 0.6, 1.2, 1.2]), { plate: 'A' }),
    k.satin(k.rr(6.6, 8.4, 15.4, 21.6, [3.8, 3.8, 1.6, 1.6]), { plate: 'K' }),
    k.cream(k.rect(6.6, 13, 15.4, 16.6), { ow: 0.45 }),
    k.ink('M8.8 14.8 H13.2', 0.5),
    k.rose(k.tube('M9 4.6 L16 3', 2), { plate: 'K' }),
    k.rose(k.tube('M13 7.8 C14.8 7.8 15.6 8.6 15.8 10', 1.3), { plate: 'K' }),
    k.gold(k.rr(8.8, 4.6, 13.6, 9, 1), { plate: 'K' }),
    k.bow(7.4, 7, 0.4, -10),
  ]].flat(Infinity).filter(Boolean))
}
