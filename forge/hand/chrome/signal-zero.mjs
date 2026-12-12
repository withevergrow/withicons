// forge/hand/chrome/signal-zero.mjs — no cellular signal: the four bars of the signal icon at full size and rising
// height, every one an empty slot (a gunmetal rim round a flat, pale well), so the icon has signal's footprint
// and reads as "bars, none lit". The generated drawing was four tiny dots on the baseline that read as an ellipsis and
// vanished at 24px. Painted with the style's own layer recipe (_chrome-core layers/emit).
import { parsePath, area } from '../../kernel/geom.mjs'
import * as F from '../../styles/_chrome-field.mjs'
import { emit, K, col } from '../../styles/_chrome-core.mjs'

const M0 = 0.7
const tf = p => [(p[0] - 12) * K.SCALE + 12 + K.TX, (p[1] - 12) * K.SCALE + 12 + K.TY]
const rings = d => parsePath(d).map(s => s.pts.map(tf))
const smooth = r => r.length < 5 ? r : r.map((p, i) => { const a = r[(i - 1 + r.length) % r.length], b = r[(i + 1) % r.length]; return [(a[0] + 2 * p[0] + b[0]) / 4, (a[1] + 2 * p[1] + b[1]) / 4] })
const loopsOf = Fd => F.contour(F.copy(Fd)).filter(l => l.length > 2 && Math.abs(area(l)) >= 0.04).map(smooth)

// a bar: 3.5 wide, rounded 1.5, standing on the baseline y 21 (the same slots as signal-high)
const bar = (x, top) => `M${x + 1.5} ${top}H${x + 2}A1.5 1.5 0 0 1 ${x + 3.5} ${top + 1.5}V19.5A1.5 1.5 0 0 1 ${x + 2} 21H${x + 1.5}A1.5 1.5 0 0 1 ${x} 19.5V${top + 1.5}A1.5 1.5 0 0 1 ${x + 1.5} ${top}Z`
const BARS = [bar(2.5, 15.5), bar(7.5, 11.25), bar(12.5, 7), bar(17.5, 2.75)]

export default function render(icon) {
  const name = (icon && icon.name) || 'signal-zero'
  const g = F.field(M0)
  for (const d of BARS) F.region(rings(d), M0, g)
  // each slot laid flat: a firm gunmetal rim round a faint well, so the four bars hold their place on white and on dark
  return emit({ glint: null, list: [
    { loops: loopsOf(F.subtract(F.offset(F.copy(g), -0.05), F.offset(F.copy(g), 0.5))), fill: col('c2'), cls: 'wm-k', op: 0.85, q: 'body' },
    { loops: loopsOf(F.offset(F.copy(g), 0.5)), fill: col('c1'), cls: 'wm-k', op: 0.22, q: 'body' },
  ] }, name, 0)
}
