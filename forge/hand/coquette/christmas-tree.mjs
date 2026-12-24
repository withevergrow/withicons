// forge/hand/coquette/christmas-tree.mjs: three soft tiers edged in cream snow, red heart baubles and pearls, a gold star
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const parts = () => {
  const tier = (t, b, h) => k.path(`M12 ${t} C${12 + h * 0.3} ${t + (b - t) * 0.5} ${12 + h * 0.7} ${b - 1.6} ${12 + h} ${b - 0.4} C${12 + h * 0.6} ${b + 1.2} ${12 - h * 0.6} ${b + 1.2} ${12 - h} ${b - 0.4} C${12 - h * 0.7} ${b - 1.6} ${12 - h * 0.3} ${t + (b - t) * 0.5} 12 ${t} Z`)
  return [
    k.gold(k.rr(10.2, 17.6, 13.8, 22.2, 0.8), { plate: 'K' }),
    k.rose(tier(9, 18.8, 9), { plate: 'K' }), k.body(tier(6, 14.2, 7.4)), k.rose(tier(3, 9.6, 5.6), { plate: 'K' }),
    k.pearls('M8 11.9 C10.4 14 13.6 14 16 11.9', 0.62, { step: 1.7, plate: 'K' }), k.pearls('M6.4 16.4 C9.6 18.8 14.4 18.8 17.6 16.4', 0.68, { step: 2, plate: 'K' }),
    k.heart(12, 7.6, 2.6, 0, { plate: 'K' }), 
    k.gold(k.star(12, 3.4, 2.9, 1.35, 0.35)),
  ]
}
export default function render() {
  return paint(parts().flat(Infinity).filter(Boolean))
}
