// forge/hand/soft3d/wallet-cards.mjs — a leather wallet pocket with three coloured cards (blue, coral, gold) fanned out of its top edge, each with a stripe, replacing the generated crumpled bag with a strap squiggle.
import { BASE, COLORS as C } from '../../styles/_soft3d-tune.mjs'

// ---- a tiny hand toolkit that paints the style's own recipe (contact shadow, lower wall, face + curvature gradient,
// lit / shaded bevel strokes, raised parts with a little occlusion) for front-facing slabs
const f = n => { const v = Math.round(n * 100) / 100; return String(Object.is(v, -0) ? 0 : v) }
const col = (r, hex) => `var(--with-soft3d-${r}, ${hex || BASE[r]})`
// a shape is a list of segments; coordinates come in pairs (M L Q C) or A rx ry rot large sweep x y; no H / V
const dd = (S, dx = 0, dy = 0) => S.map(([c, ...a]) => c === 'Z' ? 'Z' : c === 'A'
  ? 'A' + [f(a[0]), f(a[1]), a[2], a[3], a[4], f(a[5] + dx), f(a[6] + dy)].join(' ')
  : c + a.map((v, i) => f(v + (i % 2 ? dy : dx))).join(' ')).join('')
const rr = (x, y, w, h, r) => {
  const [a, b, c, e] = Array.isArray(r) ? r : [r, r, r, r]
  const s = [['M', x + a, y], ['L', x + w - b, y]]
  if (b) s.push(['A', b, b, 0, 0, 1, x + w, y + b])
  s.push(['L', x + w, y + h - c])
  if (c) s.push(['A', c, c, 0, 0, 1, x + w - c, y + h])
  s.push(['L', x + e, y + h])
  if (e) s.push(['A', e, e, 0, 0, 1, x, y + h - e])
  s.push(['L', x, y + a])
  if (a) s.push(['A', a, a, 0, 0, 1, x + a, y])
  s.push(['Z'])
  return s
}
const disc = (cx, cy, r) => [['M', cx - r, cy], ['A', r, r, 0, 1, 0, cx + r, cy], ['A', r, r, 0, 1, 0, cx - r, cy], ['Z']]
const towards = (p, q, t) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [p[0] + (q[0] - p[0]) * t / l, p[1] + (q[1] - p[1]) * t / l] }
// a polygon with rounded corners (radius r, or one per corner)
const rpoly = (pts, r) => {
  const n = pts.length, s = []
  pts.forEach((p, i) => {
    const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n], ri = Array.isArray(r) ? r[i] : r
    const t = Math.min(ri, Math.hypot(p[0] - a[0], p[1] - a[1]) / 2, Math.hypot(p[0] - b[0], p[1] - b[1]) / 2)
    s.push([i ? 'L' : 'M', ...towards(p, a, t)], ['Q', ...p, ...towards(p, b, t)])
  })
  s.push(['Z'])
  return s
}

function kit(name) {
  const out = [], gid = `wg-soft3d-${name}-0`, gid1 = `wg-soft3d-${name}-1`
  const stop = (o, r, op) => ['stop', op === 1 ? { offset: o, 'stop-color': col(r) } : { offset: o, 'stop-color': col(r), 'stop-opacity': op }]
  const defs = ['defs', {}, [['radialGradient', { id: gid, cx: 0.34, cy: 0.26, r: 0.92 },
    [stop(0, 'shine', 0.58), stop(0.38, 'shine', 0.06), stop(0.7, 'shadow', 0), stop(1, 'shadow', 0.26)]]]]
  const lin = ['linearGradient', { id: gid1, x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, 'shine', 0.5), stop(0.48, 'shine', 0.06), stop(1, 'shadow', 0.34)]]
  let glass = false
  const put = (d, a, cls) => out.push(['path', { d, ...a, class: cls }])
  const k = {
    // soft elliptical contact shadow on the floor
    ground(cx, cy, rx, ry) {
      const e = (s, op) => put(dd([['M', cx - rx * s, cy], ['A', rx * s, ry * s, 0, 1, 0, cx + rx * s, cy], ['A', rx * s, ry * s, 0, 1, 0, cx - rx * s, cy], ['Z']]), { fill: col('shadow'), 'fill-opacity': op }, 'wm-shadow')
      e(1, 0.06); e(0.8, 0.08); e(0.58, 0.11)
    },
    // a body slab: lower wall, face, curvature gradient. `wall` is the screen drop of the thickness
    slab(S, role, hex, { wall = 0.8, cls = 'wm-k', dy = 0, gloss = true } = {}) {
      if (wall) {
        put(dd(S, 0, dy + wall), { fill: col(role, hex) }, cls)
        put(dd(S, 0, dy + wall), { fill: col('shadow'), 'fill-opacity': 0.32 }, cls)
      }
      put(dd(S, 0, dy), { fill: col(role, hex), 'fill-rule': 'evenodd' }, cls)
      if (gloss) put(dd(S, 0, dy), { fill: `url(#${gid})`, 'fill-rule': 'evenodd' }, cls)
    },
    // a part standing on the face: occlusion, short wall, lifted face
    raise(S, role, hex, { lift = 0.35, cls = 'wm-a', gloss = true } = {}) {
      put(dd(S, 0.12, 0.22), { fill: col('shadow'), 'fill-opacity': 0.26 }, 'wm-k')
      put(dd(S), { fill: col(role, hex) }, cls)
      put(dd(S), { fill: col('shadow'), 'fill-opacity': 0.34 }, cls)
      put(dd(S, 0, -lift), { fill: col(role, hex), 'fill-rule': 'evenodd' }, cls)
      if (gloss) put(dd(S, 0, -lift), { fill: `url(#${gid})`, 'fill-rule': 'evenodd' }, cls)
    },
    // flat paint over a shape (a recess, a tone)
    tone(S, role, op, { cls = 'wm-k', hex, dy = 0 } = {}) { put(dd(S, 0, dy), { fill: col(role, hex), 'fill-opacity': op }, cls) },
    // strokes: lit edge (shine) and shaded edge (shadow)
    lit(S, op = 0.5, w = 0.57, cls = 'wm-shine') { put(dd(S), { fill: 'none', stroke: col('shine'), 'stroke-width': w, 'stroke-opacity': op, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, cls) },
    dark(S, op = 0.4, w = 0.57, cls = 'wm-k') { put(dd(S), { fill: 'none', stroke: col('shadow'), 'stroke-width': w, 'stroke-opacity': op, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, cls) },
    // bevel of a rounded rectangle at its face offset dy: lit on the upper left, shaded on the lower right
    bevel(x, y, w, h, r, dy = 0, { i = 0.3, cls = 'wm-k', sw = 0.57 } = {}) {
      const [a, b, c, e] = Array.isArray(r) ? r : [r, r, r, r], ri = v => Math.max(0.2, v - i)
      const X0 = x + i, X1 = x + w - i, Y0 = y + i + dy, Y1 = y + h - i + dy
      k.lit([['M', X0, Y1 - e], ['L', X0, Y0 + a], ['A', ri(a), ri(a), 0, 0, 1, x + a, Y0]], 0.38, sw, cls === 'wm-a' ? 'wm-a' : 'wm-shine')
      k.lit([['M', x + a, Y0], ['L', x + w - b, Y0]], 0.57, sw, cls === 'wm-a' ? 'wm-a' : 'wm-shine')
      k.dark([['M', x + w - b, Y0], ['A', ri(b), ri(b), 0, 0, 1, X1, y + b + dy], ['L', X1, Y1 - c], ['A', ri(c), ri(c), 0, 0, 1, x + w - c, Y1], ['L', x + e, Y1]], 0.41, sw, cls)
    },
    // a round-capped stroke in a role colour (a frame, a handle)
    stroke(S, role, hex, w, op = 1, cls = 'wm-k') { put(dd(S), { fill: 'none', stroke: col(role, hex), 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls) },
    // a glassy screen or glossy inset: flat colour, diagonal sheen, a thin shaded rim
    screen(S, role, hex, { cls = 'wm-k', dy = 0 } = {}) {
      put(dd(S, 0, dy), { fill: col(role, hex) }, cls)
      glass = true
      put(dd(S, 0, dy), { fill: `url(#${gid1})` }, cls)
      put(dd(S, 0, dy), { fill: 'none', stroke: col('shadow'), 'stroke-width': 0.4, 'stroke-opacity': 0.45, 'stroke-linejoin': 'round' }, cls)
    },
    // a dashed stitch line
    stitch(S, role, hex, op = 0.7, cls = 'wm-k') { put(dd(S), { fill: 'none', stroke: col(role, hex), 'stroke-width': 0.42, 'stroke-opacity': op, 'stroke-dasharray': '0.9 0.7', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls) },
    disc, rr, rpoly,
    nodes: () => [glass ? ['defs', {}, [...defs[2], lin]] : defs, ...out],
  }
  return k
}

export default function render() {
  const k = kit('wallet-cards')
  const LEATHER = '#9C5B35', CHOC = '#6B3F2A'
  k.ground(12, 20.6, 9.6, 1.1)
  // cards, back to front; their lower halves disappear into the pocket
  k.slab(rpoly([[3.6, 6.2], [12.6, 3.4], [14.6, 12], [5.6, 14]], 1.2), 'tint', '#5BB8E8', { wall: 0, cls: 'wm-a' })
  k.tone(rpoly([[4.2, 8], [13, 5.3], [13.35, 6.85], [4.6, 9.55]], 0.2), 'ink', 0.75, { cls: 'wm-a' })
  k.slab(rpoly([[8, 4.2], [17.4, 4.6], [17, 13], [7.6, 13]], 1.2), 'accent', '#FF6A4D', { wall: 0, cls: 'wm-a' })
  k.tone(rpoly([[7.95, 6.1], [17.35, 6.5], [17.3, 8.05], [7.9, 7.7]], 0.2), 'ink', 0.7, { cls: 'wm-a' })
  k.slab(rpoly([[12.4, 6], [20.6, 7.4], [19.6, 13.4], [11.4, 13]], 1.2), 'c2', '#F2B33D', { wall: 0, cls: 'wm-a' })
  k.raise(rr(13.6, 8.6, 2.6, 1.9, 0.5), 'c4', '#C9CFD8', { lift: 0.2 })
  // the pocket body
  k.tone(rr(3.4, 9.5, 17.2, 0.9, 0.45), 'shadow', 0.2)
  k.slab(rr(2.4, 10, 19.2, 9.6, [1.6, 1.6, 2.6, 2.6]), 'c1', LEATHER, { wall: 0.9 })
  k.bevel(2.4, 10, 19.2, 9.6, [1.6, 1.6, 2.6, 2.6])
  k.tone(rr(2.4, 10, 19.2, 1.5, [1.6, 1.6, 0, 0]), 'c3', 0.85, { hex: CHOC })
  k.lit([['M', 4, 10.3], ['L', 20, 10.3]], 0.25, 0.4)
  k.stitch([['M', 3.6, 12.5], ['L', 3.6, 17], ['A', 1.4, 1.4, 0, 0, 0, 5, 18.4], ['L', 19, 18.4], ['A', 1.4, 1.4, 0, 0, 0, 20.4, 17], ['L', 20.4, 12.5]], 'edge', '#FFF4E2', 0.5)
  return k.nodes()
}
