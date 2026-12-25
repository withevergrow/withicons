// KAWAII curve writer: a dense polyline (a field contour, a clipped centreline) -> compact path data.
// Straight stretches stay exact lines; the bends between them are fitted with cubics (Schneider) whose ends take the
// tangents of the neighbouring lines, so candy tubes keep dead-straight sides and round ends. Deterministic.
import { simplify } from '../kernel/geom.mjs'
import { nums } from './_kawaii-path.mjs'

const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k]
const dot = (a, b) => a[0] * b[0] + a[1] * b[1], len = a => Math.hypot(a[0], a[1])
const unit = a => { const l = len(a) || 1; return [a[0] / l, a[1] / l] }
const bez = (c, t) => { const m = 1 - t, a = m * m * m, b = 3 * m * m * t, d = 3 * m * t * t, e = t * t * t; return [a * c[0][0] + b * c[1][0] + d * c[2][0] + e * c[3][0], a * c[0][1] + b * c[1][1] + d * c[2][1] + e * c[3][1]] }

function one(P, u, t1, t2) {
  const p0 = P[0], p3 = P.at(-1)
  let a = 0, b = 0, c = 0, x = 0, y = 0
  for (let i = 0; i < P.length; i++) {
    const t = u[i], m = 1 - t, b0 = m * m * m, b1 = 3 * m * m * t, b2 = 3 * m * t * t, b3 = t * t * t
    const A = [t1[0] * b1, t1[1] * b1], B = [t2[0] * b2, t2[1] * b2]
    a += dot(A, A); b += dot(A, B); c += dot(B, B)
    const r = [P[i][0] - p0[0] * (b0 + b1) - p3[0] * (b2 + b3), P[i][1] - p0[1] * (b0 + b1) - p3[1] * (b2 + b3)]
    x += dot(A, r); y += dot(B, r)
  }
  const det = a * c - b * b, seg = len(sub(p3, p0))
  let k1 = det > 1e-10 ? (x * c - y * b) / det : 0, k2 = det > 1e-10 ? (a * y - b * x) / det : 0
  if (!(k1 > seg * 0.02) || !(k2 > seg * 0.02) || k1 > seg * 3 || k2 > seg * 3) k1 = k2 = seg / 3
  return [p0, add(p0, t1, k1), add(p3, t2, k2), p3]
}
function fit(P, t1, t2, tol, depth = 0) {
  if (P.length < 3) { const s = len(sub(P[1], P[0])) / 3; return [[P[0], add(P[0], t1, s), add(P[1], t2, s), P[1]]] }
  let u = [0]
  for (let i = 1; i < P.length; i++) u.push(u[i - 1] + len(sub(P[i], P[i - 1])))
  const L = u.at(-1) || 1
  u = u.map(x => x / L)
  let c, e, at
  for (let it = 0; it < 4; it++) {
    c = one(P, u, t1, t2); e = 0; at = P.length >> 1
    for (let i = 1; i < P.length - 1; i++) { const d = len(sub(bez(c, u[i]), P[i])); if (d > e) { e = d; at = i } }
    if (e <= tol) return [c]
    if (e > tol * 6) break
    // reparameterise: one Newton step each
    u = u.map((t, i) => {
      if (!i || i === P.length - 1) return t
      const q = bez(c, t), h = 1e-3, q1 = bez(c, t + h), d1 = [(q1[0] - q[0]) / h, (q1[1] - q[1]) / h], r = sub(q, P[i])
      return Math.max(0, Math.min(1, t - dot(r, d1) / (dot(d1, d1) || 1)))
    })
  }
  if (depth > 6 || P.length < 5) return [c]
  at = Math.max(2, Math.min(P.length - 3, at))
  const tm = unit(sub(P[at - 1], P[at + 1]))
  return [...fit(P.slice(0, at + 1), t1, tm, tol, depth + 1), ...fit(P.slice(at), [-tm[0], -tm[1]], t2, tol, depth + 1)]
}
const dense = (P, step) => {
  const o = [P[0]]
  for (let q = 1; q < P.length; q++) { const a = P[q - 1], b = P[q], n = Math.max(1, Math.round(len(sub(b, a)) / step)); for (let k = 1; k <= n; k++) o.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]) }
  return o
}

// polylines -> path data. closed rings or open lines; tol: how far a fitted curve may stray
export function fitD(polys, { closed = true, tol = 0.04, pre = 0.02, straight = 0.95, corner = 0.75 } = {}) {
  let out = ''
  for (const raw of polys) {
    let P = simplify(raw, pre, closed)
    if (P.length < (closed ? 3 : 2)) continue
    let n = P.length
    const E = closed ? n : n - 1
    const isLong = k => len(sub(P[(k + 1) % n], P[k % n])) >= straight
    if (closed) { // start at the end of a long edge when there is one
      let st = -1
      for (let k = 0; k < n; k++) if (isLong(k)) { st = (k + 1) % n; break }
      if (st > 0) P = [...P.slice(st), ...P.slice(0, st)]
    }
    const Q = closed ? [...P, P[0]] : P
    const segs = []
    let run = [Q[0]], tin = null
    const flush = tout => {
      if (run.length < 2) { return }
      const R = dense(run, 0.18)
      if (R.length < 3) { segs.push(['L', R.at(-1)]); return }
      let t1 = tin || unit(sub(R[Math.min(2, R.length - 1)], R[0])), t2 = tout ? [-tout[0], -tout[1]] : unit(sub(R[Math.max(0, R.length - 3)], R.at(-1)))
      if (closed && !tin && !tout) { const t = unit(sub(R[2], R[R.length - 3])); t1 = t; t2 = [-t[0], -t[1]] } // a ring with no straight side closes smoothly
      // a tangent that disagrees with the run is a real corner
      const d1 = unit(sub(R[Math.min(2, R.length - 1)], R[0])), d2 = unit(sub(R[Math.max(0, R.length - 3)], R.at(-1)))
      if (dot(t1, d1) < 0.8) t1 = d1
      if (dot(t2, d2) < 0.8) t2 = d2
      const cs = fit(R, t1, t2, tol)
      for (const c of cs) segs.push(['C', c[1], c[2], c[3]])
    }
    for (let k = 0; k < E; k++) {
      const a = Q[k], b = Q[k + 1], L = len(sub(b, a)), dir = unit(sub(b, a))
      if (L >= straight) { flush(run.length > 1 ? dir : null); segs.push(['L', b]); run = [b]; tin = dir; continue }
      // a sharp corner inside a run splits it
      if (run.length > 1) { const pd = unit(sub(a, run.at(-2))); if (Math.acos(Math.max(-1, Math.min(1, dot(pd, dir)))) > corner) { flush(null); run = [a]; tin = null } }
      run.push(b)
    }
    if (run.length > 1) flush(closed && isLong(0) ? unit(sub(Q[1], Q[0])) : null)
    let cur = Q[0].map(v => Math.round(v * 100) / 100), last = ''
    out += 'M' + nums(cur)
    const rd = p => [Math.round(p[0] * 100) / 100, Math.round(p[1] * 100) / 100]
    for (const s of segs) {
      const p = rd(s.at(-1)), dx = p[0] - cur[0], dy = p[1] - cur[1]
      if (s[0] === 'L') {
        if (Math.abs(dx) < 0.006 && Math.abs(dy) < 0.006) continue
        if (Math.abs(dy) < 0.021) { out += 'h' + nums([dx]); p[1] = cur[1]; last = 'h' } else if (Math.abs(dx) < 0.021) { out += 'v' + nums([dy]); p[0] = cur[0]; last = 'v' }
        else { const t = nums([dx, dy]); out += (last === 'l' ? (t[0] === '-' ? '' : ' ') : 'l') + t; last = 'l' }
      } else {
        const a = rd(s[1]), b = rd(s[2]), t = nums([a[0] - cur[0], a[1] - cur[1], b[0] - cur[0], b[1] - cur[1], dx, dy])
        out += (last === 'c' ? (t[0] === '-' ? '' : ' ') : 'c') + t; last = 'c'
      }
      cur = p
    }
    if (closed) out += 'z'
  }
  return out
}
