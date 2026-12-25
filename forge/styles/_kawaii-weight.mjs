// KAWAII adaptive outline weight. The soft 1.65 outline is the look, but on a busy drawing (a snowflake,
// a QR code, a candlestick chart, a fingerprint) it closes every gap and swallows every pastel region:
// the icon turns into a dark mass. The weight is measured per icon from the drawing itself:
//   gaps   - the white between two separate strokes facing each other (centreline spacing s): the outline
//            keeps at least GAP of it open, so w <= s - GAP wherever more than a speck of length is that tight;
//   fills  - every pastel region keeps a visible interior: its deepest point d from the ink keeps CORE of
//            colour on both sides, w <= 2 (d - CORE);
//   busy   - seen small, strokes piled together (filled-in wedges, a dozen twigs on a snowflake) read as a black
//            blob: the ink, blurred over ~3u, may stay nearly solid over no more than MASS of area.
// The weight is the smallest of these, floored at W_MIN and snapped to a 0.1u step, so simple icons keep the
// full INK and stay byte-identical. Pure function of the geometry: deterministic.
import { N, NN, components } from './_kawaii-field.mjs'

export const W_MAX = 1.65
export const W_MIN = 1.25
const GAP = 1.15          // white kept open between facing strokes (u; 1px at 24px)
const S_MIN = 2.4         // closer centrelines are meant to touch (a join, a crossing) or are lost at any weight
const TOL = 3             // this much tight length (u, both sides counted) is tolerated: a pinch, not a gap
const CORE = 0.62         // pastel kept on each side of a fill region's deepest point
const D_MIN = 1.25        // fill regions shallower than this are slivers: the outline owns them anyway
const COS = 0.42          // "facing": the spacing runs within ~65 deg of square to both strokes
const STEP = 0.25
const BLUR = 7            // half window of the blur (grid cells of 0.2u: a 3u window)
const SOLID = 0.9         // blurred ink this solid reads as a blob
const MASS = 5            // blob area tolerated (u^2)

const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])

// polylines [{pts, closed}] -> samples with tangent and arc position, segments with direction
function prep(lines) {
  const samples = [], segs = []
  lines.forEach((l, li) => {
    const P = l.pts
    if (P.length === 1) { samples.push({ p: P[0], t: null, li, s: 0, end: null }); segs.push({ a: P[0], b: P[0], d: null, li, s0: 0, s1: 0 }); return }
    const Q = l.closed ? [...P, P[0]] : P
    let s = 0
    for (let k = 1; k < Q.length; k++) {
      const a = Q[k - 1], b = Q[k], L = dist(a, b)
      if (L < 1e-6) continue
      const d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
      segs.push({ a, b, d, li, s0: s, s1: s + L })
      const n = Math.max(1, Math.round(L / STEP))
      for (let q = 0; q < n; q++) samples.push({ p: [a[0] + (b[0] - a[0]) * q / n, a[1] + (b[1] - a[1]) * q / n], t: d, li, s: s + L * q / n, end: null })
      s += L
    }
    const len = s
    if (!l.closed && samples.length) {
      // open ends: the cap faces outward along the tangent
      const first = samples.findIndex(x => x.li === li)
      if (first >= 0) samples[first].end = samples[first].t ? [-samples[first].t[0], -samples[first].t[1]] : null
      const last = Q.at(-1), lastSeg = segs.at(-1)
      if (lastSeg && lastSeg.li === li) samples.push({ p: last, t: lastSeg.d, li, s: len, end: lastSeg.d })
    }
    l._len = len
  })
  return { samples, segs }
}

// centreline spacing between facing strokes -> [spacing per sample]
export function spacings(lines) {
  const { samples, segs } = prep(lines)
  const out = []
  for (const sm of samples) {
    const [px, py] = sm.p, Lp = lines[sm.li]._len || 0, closed = lines[sm.li].closed
    let best = Infinity
    for (const g of segs) {
      let qx, qy, tt = 0
      if (!g.d) { qx = g.a[0]; qy = g.a[1] }
      else {
        const L = g.s1 - g.s0
        tt = Math.max(0, Math.min(L, (px - g.a[0]) * g.d[0] + (py - g.a[1]) * g.d[1]))
        qx = g.a[0] + g.d[0] * tt; qy = g.a[1] + g.d[1] * tt
      }
      const dx = qx - px, dy = qy - py, D = Math.hypot(dx, dy)
      if (D < S_MIN || D >= best) continue
      if (g.li === sm.li) {
        // the stroke's own neighbourhood is not a gap
        let ds = Math.abs(g.s0 + tt - sm.s)
        if (closed) ds = Math.min(ds, Lp - ds)
        if (ds < Math.max(2.2, 1.6 * D)) continue
      }
      const ux = dx / D, uy = dy / D
      if (g.d && Math.abs(ux * g.d[0] + uy * g.d[1]) > COS) continue
      if (sm.t) {
        const c = ux * sm.t[0] + uy * sm.t[1]
        if (Math.abs(c) > COS && !(sm.end && ux * sm.end[0] + uy * sm.end[1] > 0.75)) continue
      }
      best = D
    }
    if (best < Infinity) out.push(best)
  }
  return out
}

// area (u^2) where the ink at weight w, box-blurred over a (2 BLUR + 1)-cell window, is at least SOLID
function massAt(dInk, w) {
  const h = w / 2, M = N + 1, S = new Float64Array(M * M)
  for (let j = 0; j < N; j++) {
    let row = 0
    for (let i = 0; i < N; i++) { row += dInk[j * N + i] < h ? 1 : 0; S[(j + 1) * M + i + 1] = S[j * M + i + 1] + row }
  }
  const box = (2 * BLUR + 1) ** 2
  let c = 0
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    if (!(dInk[j * N + i] < h)) continue
    const i0 = Math.max(0, i - BLUR), i1 = Math.min(N, i + BLUR + 1), j0 = Math.max(0, j - BLUR), j1 = Math.min(N, j + BLUR + 1)
    if (S[j1 * M + i1] - S[j0 * M + i1] - S[j1 * M + i0] + S[j0 * M + i0] >= SOLID * box) c++
  }
  return c * 0.04
}

// lines: ink polylines; fills: region rings (even-odd); dInk: distance field to the ink centrelines
export function inkWeight(lines, fills, dInk) {
  const res = { w: W_MAX, gap: W_MAX, fill: W_MAX, busy: W_MAX }
  const L = lines.filter(l => l.pts && l.pts.length)
  if (!L.length) return res
  // gaps
  const sp = spacings(L).sort((a, b) => a - b)
  const k = Math.floor(TOL / STEP)
  if (sp.length > k) res.gap = sp[k] - GAP
  // fills
  if (fills && fills.mask) {
    const { comps } = components(fills.mask)
    for (const c of comps) {
      if (c.cells.length * 0.04 < 0.6) continue
      let d = 0
      for (const q of c.cells) if (dInk[q] > d) d = dInk[q]
      if (d < D_MIN) continue
      res.fill = Math.min(res.fill, 2 * (d - CORE))
    }
  }
  // busy: ink masses. Seen small, a drawing is its ink blurred over about a stroke and a half: wherever that
  // blur stays nearly solid (a filled-in wedge, a closed gap, strokes piled on strokes) the eye sees a black
  // blob. A lone stroke stays near 0.73, a crossing peaks just past 0.9 over a speck; the weight steps down
  // until the blobs shrink below MASS
  res.mass = massAt(dInk, W_MAX)
  for (let w = W_MAX; w >= W_MIN - 1e-9; w -= 0.1) { res.busy = Math.round(w * 10) / 10; if ((w === W_MAX ? res.mass : massAt(dInk, w)) <= MASS) break }
  res.w = Math.max(W_MIN, Math.min(W_MAX, Math.floor(Math.min(res.gap, res.fill, res.busy) * 10 + 1e-6) / 10))
  return res
}
