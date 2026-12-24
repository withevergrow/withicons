// forge/hand/coquette/file-spreadsheet.mjs: the cream page with a neat ruled sheet: rose header row and fine rose cell lines
import * as k from '../../styles/_coquette-kit.mjs'
import { paint } from '../../styles/_coquette-paint.mjs'
import { base } from '../../styles/_coquette-family.mjs'

export default function render() {
  const m = k.rr(7, 10.2, 17, 18.8, 0.9)
  return paint([
    base.file(k),
    k.cream(m, { plate: 'A', ow: 0.5 }),
    k.rose(k.inter(m, k.rect(5, 9, 19, 13)), { plate: 'A', ow: 0.5 }),
    k.ink(k.inter(k.tube('M7 15.8 H17 M10.6 12.6 V18.8 M13.8 12.6 V18.8', 0.6), m), 0, { plate: 'A' }),
    base.fileBow(k),
  ].flat(Infinity).filter(Boolean))
}
