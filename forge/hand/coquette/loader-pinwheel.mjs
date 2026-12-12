// forge/hand/coquette/loader-pinwheel.mjs — a pinwheel loader: four swirling sickle blades in alternating blush and rose whirling round a pearl centre inside a thin rose ring; replaces S-curves that read as a yin-yang or a ball.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

const R = 8.2, D = Math.PI / 180
const r2 = v => Math.round(v * 100) / 100
function blade(a0) {
  const pts = []
  // leading edge: from the centre out to the rim, bowed against the spin
  for (let i = 0; i <= 12; i++) { const t = i / 12, r = R * t, a = a0 - 38 * Math.sin(Math.PI * t) * (1 - t * 0.3); pts.push([r * Math.cos(a * D), r * Math.sin(a * D)]) }
  // the rim, 72 degrees
  for (let i = 1; i <= 12; i++) { const a = a0 + 72 * i / 12; pts.push([R * Math.cos(a * D), R * Math.sin(a * D)]) }
  // trailing edge curling back into the centre
  for (let i = 1; i < 12; i++) { const t = 1 - i / 12, r = R * t, a = a0 + 72 - 30 * Math.sin(Math.PI * t); pts.push([r * Math.cos(a * D), r * Math.sin(a * D)]) }
  return pts.map(([x, y]) => [r2(12 + x), r2(12 + y)])
}
export default function render() {
  return paint([[
    k.rose(k.ring(12, 12, 10.2, 1.2), { plate: 'K', ow: 0.4 }),
    [0, 90, 180, 270].map((a, i) => (i % 2 ? k.rose : k.body)(k.poly(blade(a), 0.6), { plate: 'K' })),
    k.pearl(12, 12, 1.6, { plate: 'K' }),
  ]].flat(Infinity).filter(Boolean))
}
