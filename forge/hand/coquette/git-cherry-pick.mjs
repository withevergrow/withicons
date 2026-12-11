// forge/hand/coquette/git-cherry-pick.mjs — a rose main branch line with two blush commit nodes, a curved branch reaching out to a picked commit drawn as a ribbon-red cherry with a gold stem and rose leaf; replaces tangled thin curves under a bow.
import { KIT as k } from '../../styles/_coquette-render.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'

export default function render() {
  return paint([[
    k.rose(k.union(k.seg(6, 2.6, 6, 21.4, 2), k.tube('M6 10.4 C6 14.2 10 15.6 13.8 15.6', 2)), { plate: 'K', ow: 0.45 }),
    k.body(k.union(k.disc(6, 5.2, 2.5), k.disc(6, 18.8, 2.5))),
    k.wire('M17.4 12.4 C17.4 9.6 18 7.4 19.6 5.6', 0.9, { plate: 'S' }),
    k.rose(k.path('M19.6 5.6 C20.4 3.6 22 3 22.6 3.4 C22.6 4.8 21.4 6 19.6 5.6 Z'), { plate: 'S', ow: 0.35 }),
    k.satin(k.disc(17, 15.6, 3.4), { plate: 'A' }),
  ]].flat(Infinity).filter(Boolean))
}
