// forge/hand/anime/citrus.mjs - a full half orange slice, flat side up: a thick orange rind, a pale pith ring and four
// big juicy segments split by pith spokes, with a glossy streak and a sparkle (palette roles: c3 rind, c2 pith, c1 flesh).
import { compose } from '../../styles/_anime-compose.mjs'
import { k } from '../../styles/_anime-render.mjs'

const hex = { c1: '#FFAA2E', c3: '#FF8A1A', c2: '#FFF1D2' }
const CX = 12, CY = 7.2
export default function render(icon) {
  const spokes = [45, 90, 135].map(d => { const a = d * Math.PI / 180; return [[CX, CY], [CX + 8 * Math.cos(a), CY + 8 * Math.sin(a)]] })
  const flesh = k.cut(k.sector(CX, CY, 6.9, 0, 180), k.stroke(spokes, 1.1), k.circle(CX, CY, 1.3), k.rect(0, 0, 24, CY + 0.6))
  const ops = [
    k.surf(k.sector(CX, CY, 10, 0, 180), 'c3', { shine: 'none', shade: 0.9 }),
    k.surf(k.sector(CX, CY, 8.2, 0, 180), 'c2', { shine: 'none', ol: 0.3, shade: 0 }),
    k.surf(flesh, 'c1', { shine: 'none', ol: 0.3, shade: 0.7 }),
    k.shine(k.lens(6.2, 10.2, 7.6, 12.6, 0.35)),
    k.sparkleAt(19.6, 3.4, 1.8, { mx: -1, my: 1 }),
  ]
  return compose(ops, { seed: icon.name, hex })
}
