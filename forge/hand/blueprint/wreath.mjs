// forge/hand/blueprint/wreath.mjs — the drafted wreath: a ring of eight large leaf lobes (scalloped outside, scalloped
// inside in step, so the band waves evenly), three berries at the crown and a simple two-loop bow with tails at the bottom (the
// generated drawing was a dense ring of tiny bumps that went muddy). The chain centre mark marks the ring's centre.
import { parseSegs, segPt, segSplit, segLen, chainD } from '../../styles/_blueprint-path.mjs'
import { parsePath, pointInRing, distToPolyline } from '../../kernel/geom.mjs'

const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const f = v => Math.round(v * 100) / 100
const C = [12, 10.75]

// n lobes bulging by b (negative: inward) from radius r, starting at angle a
function lobes(r, n, b, a) {
  let d = ''
  for (let i = 0; i < n; i++) {
    const a0 = a + i * 2 * Math.PI / n, a1 = a0 + 2 * Math.PI / n, am = (a0 + a1) / 2
    const q = (t, R) => `${f(C[0] + R * Math.cos(t))} ${f(C[1] + R * Math.sin(t))}`
    d += (i ? '' : `M${q(a0, r)}`) + `Q${q(am, r + 2 * b)} ${q(a1, r)}`
  }
  return d + 'Z'
}
function clipD(d, keep) {
  let out = ''
  for (const { segs } of parseSegs(d)) {
    let run = []
    const flush = () => { if (run.reduce((a, g) => a + segLen(g), 0) > 1) out += chainD(run); run = [] }
    for (const s of segs) {
      const M = 240, ok = []
      for (let k = 0; k <= M; k++) ok.push(keep(segPt(s, k / M)))
      let k = 0
      while (k <= M) {
        if (!ok[k]) { flush(); k++; continue }
        const a = k
        while (k <= M && ok[k]) k++
        const t0 = a / M, t1 = (k - 1) / M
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

const BOW = 'M12 18.75C10.75 17.25 7.75 16.75 7.75 18.5C7.75 20.25 10.75 20.25 12 18.75C13.25 17.25 16.25 16.75 16.25 18.5C16.25 20.25 13.25 20.25 12 18.75Z'
const TAILS = 'M11.5 19.75L10 22.5M12.5 19.75L14 22.5'

export default function render() {
  const bow = parsePath(BOW).map(s => s.pts), tails = parsePath(TAILS).map(s => s.pts)
  const keep = p => !bow.some(r => pointInRing(p, r) || distToPolyline(p, r, true) < 1.6)
    && !tails.some(t => distToPolyline(p, t) < 1.6)
  const a0 = Math.PI / 2 + Math.PI / 8
  const ring = lobes(7.5, 8, 1.1, a0) + lobes(4.25, 8, 0.55, a0)
  const berry = t => ['circle', { cx: f(C[0] + 6.1 * Math.cos(t)), cy: f(C[1] + 6.1 * Math.sin(t)), r: 0.75, fill: 'currentColor', stroke: 'none', class: 'wm-k' }]
  return [
    ['path', { d: `M${C[0] - 2}  ${C[1]}H${C[0] - 1.2}M${C[0] - .5} ${C[1]}H${C[0] + .5}M${C[0] + 1.2} ${C[1]}H${C[0] + 2}M${C[0]} ${C[1] - 2}V${C[1] - 1.2}M${C[0]} ${C[1] - .5}V${C[1] + .5}M${C[0]} ${C[1] + 1.2}V${C[1] + 2}`, ...con(0.5) }],
    ['path', { d: clipD(ring, keep), class: 'wm-k' }],
    berry(-Math.PI / 2), berry(-Math.PI / 2 - 0.4), berry(-Math.PI / 2 + 0.4),
    ['path', { d: BOW + TAILS, class: 'wm-a' }],
  ]
}
