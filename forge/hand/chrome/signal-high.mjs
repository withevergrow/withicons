// forge/hand/chrome/signal-high.mjs — cellular signal, three of four bars lit: three fat rounded chrome bars of rising
// height on one baseline, and the tallest fourth slot left as a faint ghost bar, so the icon keeps the full signal
// footprint and reads as strong-but-not-full. The generated drawing stroked hairline bars and a stray dot that collapsed
// to slivers at 24px. Painted with the style's own layer recipe (_chrome-core layers/emit).
import { parsePath, area } from '../../kernel/geom.mjs'
import * as F from '../../styles/_chrome-field.mjs'
import { layers, emit, K, col } from '../../styles/_chrome-core.mjs'

const M0 = 0.7
const tf = p => [(p[0] - 12) * K.SCALE + 12 + K.TX, (p[1] - 12) * K.SCALE + 12 + K.TY]
const rings = d => parsePath(d).map(s => s.pts.map(tf))
const size = n => n.reduce((a, x) => a + (x[0] === 'defs' ? 0 : x[1].d.length + 70), 0)
const smooth = r => r.length < 5 ? r : r.map((p, i) => { const a = r[(i - 1 + r.length) % r.length], b = r[(i + 1) % r.length]; return [(a[0] + 2 * p[0] + b[0]) / 4, (a[1] + 2 * p[1] + b[1]) / 4] })
const loopsOf = Fd => F.contour(F.copy(Fd)).filter(l => l.length > 2 && Math.abs(area(l)) >= 0.04).map(smooth)

// a bar: 3.5 wide, rounded 1.5, standing on the baseline y 21
const bar = (x, top) => `M${x + 1.5} ${top}H${x + 2}A1.5 1.5 0 0 1 ${x + 3.5} ${top + 1.5}V19.5A1.5 1.5 0 0 1 ${x + 2} 21H${x + 1.5}A1.5 1.5 0 0 1 ${x} 19.5V${top + 1.5}A1.5 1.5 0 0 1 ${x + 1.5} ${top}Z`
const LIT = [bar(2.5, 15.5), bar(7.5, 11.25), bar(12.5, 7)]
const GHOST = bar(17.5, 2.75)

export default function render(icon) {
  const name = (icon && icon.name) || 'signal-high'
  const fK = F.field(M0)
  for (const d of LIT) F.region(rings(d), M0, fK)
  const g = F.region(rings(GHOST), M0)
  const Ls = layers({ T: {}, K: F.open(F.copy(fK), K.ROUND), Af: null, Ab: null, S: null, sil: F.copy(fK), txt: null, seam: null })
  // the empty slot: the full bar laid flat: a gunmetal rim round a pale well so it holds its place on white and on dark
  const ghost = [
    { loops: loopsOf(F.subtract(F.offset(F.copy(g), -0.05), F.offset(F.copy(g), 0.5))), fill: col('c2'), cls: 'wm-deco', op: 0.85, q: 'body' },
    { loops: loopsOf(F.offset(F.copy(g), 0.5)), fill: col('c1'), cls: 'wm-deco', op: 0.22, q: 'body' },
  ]
  Ls.list = [...ghost, ...Ls.list]
  let out = emit(Ls, name, 0)
  for (let t = 1; t < 3 && size(out) > 9000; t++) out = emit(Ls, name, t)
  return out
}
