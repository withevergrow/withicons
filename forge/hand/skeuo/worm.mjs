// skeuo / worm: a glossy pink earthworm in a soft S: a tube that tapers to the tail, debossed ring segments, a deeper
// saddle band, a rounder head with a bead eye and a smile, and a pale belly sheen. The generated drawing was a green
// zigzag with no head.
import { parsePath } from '../../kernel/geom.mjs'
import * as F from '../../styles/_skeuo-field.mjs'
import { Out, piece, castShadow, v } from '../../styles/_skeuo-paint.mjs'

const R = 1.6
const rod = (d, w) => F.exact(F.strokes(parsePath(d), w, R), R)
const dot = (x, y, r) => F.exact(F.strokes([{ pts: [[x, y]] }], 2 * r, R), R)
const r2 = x => +x.toFixed(2)

const SKIN = { c: '#EE8A9C', ink: '#7A2238', f: 'gloss' }
const SADDLE = { c: '#D9667E', ink: '#6E1A30', f: 'gloss' }
// the spine: two cubic spans, tail (left) to head (upper right)
const SPANS = [[[2.8, 16.6], [4.4, 12], [8.8, 11.6], [10.8, 14.8]], [[10.8, 14.8], [12.8, 18], [16.6, 18], [17.6, 13.8]]]
const HEAD = [18.2, 10.6], HR = 2.7
const bez = ([a, b, c, d], t) => { const u = 1 - t; return [0, 1].map(k => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]) }
const pt = s => { const i = Math.min(1, Math.floor(s * 2)), t = s * 2 - i; return bez(SPANS[i], t) }
const rad = s => 1.15 + 0.95 * Math.min(1, s / 0.55)

export default function render() {
  const out = new Out()
  const body = F.field(R)
  for (let i = 0; i <= 60; i++) { const s = i / 60, [x, y] = pt(s); F.strokes([{ pts: [[x, y]] }], 2 * rad(s), R, body) }
  // neck up into the head
  F.strokes([{ pts: [pt(1), HEAD] }], 2 * 2.1, R, body)
  F.strokes([{ pts: [HEAD] }], 2 * HR, R, body)
  F.exact(body, R)
  out.cls = 'wm-shadow'
  castShadow(out, body, body)
  out.cls = 'wm-k'
  piece(out, body, 'c1', SKIN)
  // the saddle band near the head
  const sad = []
  for (const s of [0.74, 0.8, 0.86]) {
    const p = pt(s), q = pt(s + 0.01), dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy), r = rad(s) + 0.4
    sad.push([p[0] - dy / L * r, p[1] + dx / L * r], [p[0] + dy / L * r, p[1] - dx / L * r])
  }
  const saddle = F.intersect(F.exact(F.region([[sad[0], sad[1], sad[5], sad[4]]], R), R), F.copy(body))
  piece(out, saddle, 'c2', SADDLE, { noEdge: true, noHot: true })
  // ring segments: a debossed groove across the tube with a lit lip beside it
  let rings = ''
  for (const s of [0.14, 0.28, 0.42, 0.56, 0.94]) {
    const p = pt(s), q = pt(s + 0.01), dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy), r = rad(s) + 0.3
    rings += `M${r2(p[0] - dy / L * r)} ${r2(p[1] + dx / L * r)}L${r2(p[0] + dy / L * r)} ${r2(p[1] - dx / L * r)}`
  }
  out.fill(F.intersect(rod(rings, 0.42), F.offset(F.copy(body), 0.2)), v('ink', SKIN.ink), 0.55)
  // a pale belly sheen along the underside of the first bend
  out.fill(rod('M4.6 15.2C5.6 13.6 7.6 13.2 9 14.2', 0.45), v('tint', '#FFE3EA'), 0.7)
  // face: a glossy bead eye and a small smile
  out.fill(dot(19.1, 9.9, 0.85), v('ink', '#2A0E16'), 1)
  out.fill(dot(18.85, 9.62, 0.28), v('shine', '#FFFFFF'), 0.95)
  out.fill(rod('M18.6 12Q19.6 12.6 20.4 11.8', 0.36), v('ink', '#2A0E16'), 0.6)
  return out.nodes
}
