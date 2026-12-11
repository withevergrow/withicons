// forge/hand/bauhaus/choco-strawberry.mjs: a red strawberry dipped in brown chocolate (wavy edge), cream seeds on the bare red top and a green calyx with a stem.
import { drop, path, clip, dot, lens, seg2, join } from '../../styles/_bauhaus-prim.mjs'
import { compose } from '../../styles/_bauhaus-compose.mjs'
const tag = (cls, layers) => compose(layers, null).map(n => { n[1].class = cls; return n })
const CHOC = '#7A4127'

export default function render() {
  const berry = drop(12, 11.5, 7.5, 12, 22, 1.5)
  const dip = clip(path('M2 14.25C4.5 12.75 6 15.75 8.25 14.75C10.5 13.75 11.25 12.5 13.5 13.5C15.75 14.5 17 16 22 13.25V23H2Z'), berry)
  const nodes = [
    ...tag('wm-k', [
      ['c1', berry],
      ['c2', dip],
      ['tint', dot(9, 9.75, 0.75), dot(15, 9.75, 0.75), dot(12, 11.5, 0.75), dot(7.5, 12.5, 0.7), dot(16.5, 12.25, 0.7)],
      ['accent', lens(12, 5.25, 5.75, 6.5, 1.6), lens(12, 5.25, 18.25, 6.5, 1.6, 1.6), lens(12, 5.25, 9, 8.5, 1.2), lens(12, 5.25, 15, 8.5, 1.2, 1.2), seg2(12, 5.5, 12.75, 2, 1.75)],
    ]),
  ]
  // the chocolate is c2 painted brown by default (the icon's palettes set c2 to chocolate too)
  for (const n of nodes) if (n[1].fill.includes('-c2,')) n[1].fill = `var(--with-bauhaus-c2, ${CHOC})`
  return nodes
}
