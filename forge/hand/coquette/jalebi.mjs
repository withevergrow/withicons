// forge/hand/coquette/jalebi.mjs — a syrupy golden-orange jalebi: one piped coil whose last strand loops back over the spiral
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

// fried-gold and syrup tones in the same roles, so palettes still recolour it
const TONE = { accent: '#F2A23C', edge: '#FFE9B8', ink: '#8A3412' }
const COIL = Array.from({ length: 121 }, (_, i) => { const a = (-560 + 810 * i / 120) * Math.PI / 180, r = 0.6 + 7.9 * i / 120; return [11.6 + r * Math.cos(a) * 1.04, 12.4 + r * Math.sin(a) * 0.98] })
const LOOP = 'M8.6 4.6 C12.6 2.6 16 4.6 14.6 8.6 C13.4 12 9.4 13.4 10 17 C10.6 20.4 15 21.6 20.4 20.2'

export default function render() {
  const nodes = paint([
    k.gold(k.tube(COIL, 2.7), { plate: 'K' }),
    k.gold(k.tube(LOOP, 2.6), { plate: 'K' }),
  ])
  return nodes.map(([t, a]) => [t, { ...a, fill: a.fill.replace(/(coquette-(\w+)), #\w+/, (m, v, r) => TONE[r] ? `${v}, ${TONE[r]}` : m) }])
}
