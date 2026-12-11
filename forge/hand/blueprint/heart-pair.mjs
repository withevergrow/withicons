// forge/hand/blueprint/heart-pair.mjs — the drafted pair of hearts: a large heart behind on the left and a smaller one
// in front on the right, both complete outlines, the back heart broken off with a clear gap where the front one
// overlaps it (the generated drawing left the back heart as an open stroke fragment, so it read as a broken heart).
import { parseSegs, segPt, segSplit, segLen, chainD } from '../../styles/_blueprint-path.mjs'
import { parsePath, pointInRing, distToPolyline } from '../../kernel/geom.mjs'

const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }
const f = v => Math.round(v * 100) / 100

// a heart of half-width w and height h, top of the lobes at y0, centred on x; path starts on the right flank
function heart(x, y0, w, h) {
  const X = u => f(x + u * w), Y = v => f(y0 + v * h)
  return `M${X(1)} ${Y(0.34)}C${X(1)} ${Y(0.65)} ${X(0.45)} ${Y(0.84)} ${X(0)} ${Y(1)}`
    + `C${X(-0.45)} ${Y(0.84)} ${X(-1)} ${Y(0.65)} ${X(-1)} ${Y(0.34)}`
    + `C${X(-1)} ${Y(0.14)} ${X(-0.72)} ${Y(0)} ${X(-0.5)} ${Y(0)}`
    + `C${X(-0.25)} ${Y(0)} ${X(-0.07)} ${Y(0.06)} ${X(0)} ${Y(0.14)}`
    + `C${X(0.07)} ${Y(0.06)} ${X(0.25)} ${Y(0)} ${X(0.5)} ${Y(0)}`
    + `C${X(0.72)} ${Y(0)} ${X(1)} ${Y(0.14)} ${X(1)} ${Y(0.34)}Z`
}

// keep only the parts of d where keep(p) holds, as exact sub-curves
function clipD(d, keep) {
  let out = ''
  for (const { segs } of parseSegs(d)) {
    let run = []
    const flush = () => { if (run.reduce((a, g) => a + segLen(g), 0) > 1) out += chainD(run); run = [] }
    for (const s of segs) {
      const N = 240, ok = []
      for (let k = 0; k <= N; k++) ok.push(keep(segPt(s, k / N)))
      let k = 0
      while (k <= N) {
        if (!ok[k]) { flush(); k++; continue }
        const a = k
        while (k <= N && ok[k]) k++
        const t0 = a / N, t1 = (k - 1) / N
        if (t1 - t0 < 1e-6) continue
        let piece = t1 < 1 ? segSplit(s, t1)[0] : s
        if (t0 > 0) piece = segSplit(piece, t0 / t1)[1]
        if (t0 > 0) flush()
        run.push(piece)
        if (t1 < 1) flush()
      }
    }
    flush()
  }
  return out
}

export default function render() {
  const back = heart(9, 3.75, 7, 15.75), front = heart(16, 10.25, 5, 10.75)
  const ring = parsePath(front)[0].pts
  const keep = p => !pointInRing(p, ring) && distToPolyline(p, ring, true) > 1.75
  return [
    ['path', { d: 'M2 23H21M2 21.7V23.3M21 21.7V23.3', ...con(0.5) }],
    ['path', { d: 'M1.35 23.65L2.65 22.35M20.35 23.65L21.65 22.35', ...tick }],
    ['path', { d: clipD(back, keep), class: 'wm-k' }],
    ['path', { d: front, class: 'wm-a' }],
  ]
}
