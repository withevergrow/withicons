// forge/hand/chrome/rat.mjs — a polished chrome rat in side view facing right: a long chrome body arching to a pointed
// snout, a round gunmetal ear parted from the head, a printed ink eye with a white catchlight, a hot-pink enamel nose,
// whiskers, two little gunmetal feet and a long gunmetal tail curling under the rump. The generated drawing (from the
// rat skeleton) fused ear and feet into a slipper-like lump. Body, ear, feet and tail are painted with the style's own
// recipe (_chrome-core layers/emit), the face is printed on top like the house dog.
// Motion: the whole rat wiggles (wm-k).
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_chrome-field.mjs'
import { layers, emit, K, col } from '../../styles/_chrome-core.mjs'

// the style's placement: drawing scaled about the centre and lifted for the shadow
const tf = p => [(p[0] - 12) * K.SCALE + 12 + K.TX, (p[1] - 12) * K.SCALE + 12 + K.TY]
const lines = d => parsePath(d).map(s => ({ pts: s.pts.map(tf), closed: s.closed }))
const rings = d => parsePath(d).map(s => s.pts.map(tf))
const M0 = 0.7
const r2 = v => Math.round(v * 100) / 100
const size = n => n.reduce((a, x) => a + (x[0] === 'defs' ? 0 : JSON.stringify(x[1]).length + 20), 0)
const TD = d => d.replace(/(-?\d*\.?\d+) (-?\d*\.?\d+)/g, (_, x, y) => { const [a, b] = tf([+x, +y]); return `${r2(a)} ${r2(b)}` })

const BODY = 'M7 17C4.75 17 3.75 15.5 3.75 13.5C3.75 10.25 6.5 8.25 10.25 8.25C13.25 8.25 15.5 9.25 17.25 11L21 14.25' +
  'C21.75 14.9 21.4 15.9 20.5 16L17.5 16.4C16.6 16.8 15.75 17 14.75 17Z'
const EAR = 'M11.6 7.6A2.4 2.4 0 1 1 16.4 7.6A2.4 2.4 0 1 1 11.6 7.6Z'
const TAIL = 'M4.75 15.5C2.25 15.75 1.25 17.75 2 19.1C2.75 20.4 5.25 20.75 8.25 19.9'
const FEET = 'M9 16H11V18.6A1 1 0 0 1 9 18.6Z M14 16H16V18.6A1 1 0 0 1 14 18.6Z'

export default function render(icon) {
  const name = (icon && icon.name) || 'rat'
  const body = F.strokes(lines(BODY), 1.6, M0)
  F.region(rings(BODY), M0, body)
  const back = F.strokes(lines(TAIL), 1.75, M0)
  F.region(rings(FEET), M0, back)
  const ear = F.strokes(lines(EAR), 1, M0)
  F.region(rings(EAR), M0, ear)
  const round = x => F.open(F.copy(x), K.ROUND)
  const sil = F.copy(body); F.union(sil, back); F.union(sil, ear)
  const Ls = layers({ T: {}, K: round(body), Af: round(ear), Ab: round(back), S: null, sil, txt: null, seam: null })
  for (const L of Ls.list) if (L.cls !== 'wm-shine' && L.cls !== 'wm-shadow') L.cls = 'wm-k'
  let out = emit(Ls, name, 0)
  for (let t = 1; t < 3 && size(out) > 9000; t++) out = emit(Ls, name, t)
  const s = K.SCALE
  const [ex, ey] = tf([16.85, 12.35]), [nx, ny] = tf([20.9, 15.1])
  return [
    ...out,
    ['path', { d: TD('M19.25 14.6L22.25 13.75M19.4 15.35L22.4 15.9'), stroke: col('ink'), 'stroke-width': 0.35, 'stroke-linecap': 'round', 'stroke-opacity': 0.75, class: 'wm-k' }],
    ['circle', { cx: r2(ex), cy: r2(ey), r: r2(1.3 * s), fill: col('edge'), class: 'wm-k' }],
    ['circle', { cx: r2(ex), cy: r2(ey), r: r2(0.95 * s), fill: col('ink'), class: 'wm-k' }],
    ['circle', { cx: r2(ex - 0.3 * s), cy: r2(ey - 0.35 * s), r: r2(0.33 * s), fill: col('shine'), class: 'wm-k' }],
    ['circle', { cx: r2(nx), cy: r2(ny), r: r2(0.75 * s), fill: col('accent'), stroke: col('ink'), 'stroke-width': 0.3, class: 'wm-k' }],
  ]
}
