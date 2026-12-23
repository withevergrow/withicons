// forge/hand/soft3d/eraser.mjs — a chunky two-tone eraser lying at an angle: a pink rubber block with crisp rounded corners and a deep lower-right wall, a blue paper sleeve wrapped round its upper half with a white stripe, and two small rubber crumbs at the rubbing end. Replaces the weak generated wedge.
// Roles: rubber c1, sleeve c3, stripe tint. Motion: body wm-k (sways on its rubbing edge), sleeve wm-a, crumbs wm-deco, shadow, shine.

// ---- a small soft3d hand toolkit (inlined per file): contact shadow, lower-right wall, face + light gradient, lit / shaded
// edges, raised parts with occlusion, round rods with a shaded underside and a lit top line
const f = n => { const v = Math.round(n * 100) / 100; return String(Object.is(v, -0) ? 0 : v) }
const col = (r, hex) => `var(--with-soft3d-${r}, ${hex})`
const SH = col('shadow', '#613541'), SN = col('shine', '#FFFFFF')
const q = (x, y) => `${f(x)} ${f(y)}`
// move an absolute M L C Q A Z path by (dx, dy)
const mv = (d, dx = 0, dy = 0) => d.replace(/([MLCQA])([^MLCQAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
// rounded rectangle (r scalar or [tl, tr, br, bl]), clockwise
const rr = (x, y, w, h, r) => {
  const [a, b, c, e] = Array.isArray(r) ? r : [r, r, r, r]
  let d = `M${q(x + a, y)}L${q(x + w - b, y)}`
  if (b) d += `A${f(b)} ${f(b)} 0 0 1 ${q(x + w, y + b)}`
  d += `L${q(x + w, y + h - c)}`
  if (c) d += `A${f(c)} ${f(c)} 0 0 1 ${q(x + w - c, y + h)}`
  d += `L${q(x + e, y + h)}`
  if (e) d += `A${f(e)} ${f(e)} 0 0 1 ${q(x, y + h - e)}`
  d += `L${q(x, y + a)}`
  if (a) d += `A${f(a)} ${f(a)} 0 0 1 ${q(x + a, y)}`
  return d + 'Z'
}
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
const poly = (...p) => 'M' + p.map(([x, y]) => q(x, y)).join('L') + 'Z'
const towards = (p, o, t) => { const l = Math.hypot(o[0] - p[0], o[1] - p[1]) || 1; return [p[0] + (o[0] - p[0]) * t / l, p[1] + (o[1] - p[1]) * t / l] }
// polygon with rounded corners (r scalar or per corner)
const rpoly = (pts, r) => {
  const n = pts.length
  let d = ''
  pts.forEach((p, i) => {
    const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n], ri = Array.isArray(r) ? r[i] : r
    const t = Math.min(ri, Math.hypot(p[0] - a[0], p[1] - a[1]) / 2, Math.hypot(p[0] - b[0], p[1] - b[1]) / 2)
    d += (i ? 'L' : 'M') + q(...towards(p, a, t)) + 'Q' + q(...p) + ' ' + q(...towards(p, b, t))
  })
  return d + 'Z'
}

function kit(name, extra = []) {
  const out = [], used = new Set(), gid = n => `wg-soft3d-${name}-${n}`, url = n => (used.add(n), `url(#${gid(n)})`)
  const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
  const defs = [
    // 0 face light from the upper left
    ['radialGradient', { id: gid(0), cx: 0.34, cy: 0.26, r: 0.92 }, [stop(0, SN, 0.58), stop(0.38, SN, 0.06), stop(0.7, SH, 0), stop(1, SH, 0.26)]],
    // 1 round body / sphere
    ['radialGradient', { id: gid(1), cx: 0.36, cy: 0.3, r: 0.78 }, [stop(0, SN, 0.6), stop(0.42, SN, 0.04), stop(0.75, SH, 0.06), stop(1, SH, 0.32)]],
    // 2 a horizontal cylinder (rolled across its height)
    ['linearGradient', { id: gid(2), x1: 0, y1: 0, x2: 0, y2: 1 }, [stop(0, SN, 0.2), stop(0.28, SN, 0.55), stop(0.55, SN, 0), stop(1, SH, 0.34)]],
    // 3 a diagonal cylinder (axis from upper right to lower left, rolled across it)
    ['linearGradient', { id: gid(3), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.3), stop(0.3, SN, 0.6), stop(0.52, SN, 0), stop(0.8, SH, 0.1), stop(1, SH, 0.36)]],
    ...extra.map(([n, fn]) => fn(gid(n), stop)),
  ]
  const put = (d, a, cls = 'wm-k') => out.push(['path', { d, ...a, class: cls }])
  const k = {
    url, put,
    ground(cx, cy, rx, ry = 1.2) {
      ;[[1, 0.06], [0.8, 0.08], [0.58, 0.11]].forEach(([s, o]) => put(ell(cx, cy, rx * s, ry * s), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
    },
    // extruded body: wall to the lower right, face, light
    slab(d, c, { dx = 0, dy = 0.8, cls = 'wm-k', g = 0, ws = 0.32, rim = 0.22, n = 3 } = {}) {
      if (dx || dy) {
        const W = Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
        const fr = n === 1 ? { 'fill-rule': 'evenodd' } : {}
        put(W, { fill: c, ...fr }, cls); put(W, { fill: SH, 'fill-opacity': ws, ...fr }, cls)
      }
      put(d, { fill: c, 'fill-rule': 'evenodd' }, cls)
      if (g !== null) put(d, { fill: url(g), 'fill-rule': 'evenodd' }, cls)
      if (rim) put(d, { fill: 'none', stroke: SH, 'stroke-width': 0.4, 'stroke-opacity': rim }, cls)
    },
    // a part standing on a face: occlusion, short wall, lifted face
    raise(d, c, { lift = 0.4, cls = 'wm-k', g = 0, occ = 0.24 } = {}) {
      put(mv(d, 0.15, 0.3), { fill: SH, 'fill-opacity': occ, 'fill-rule': 'evenodd' }, cls)
      k.slab(mv(d, 0, -lift), c, { dy: lift, cls, g, ws: 0.34, rim: 0.18, n: 1 })
    },
    tone(d, c, op = 1, cls = 'wm-k') { put(d, op < 1 ? { fill: c, 'fill-opacity': op, 'fill-rule': 'evenodd' } : { fill: c, 'fill-rule': 'evenodd' }, cls) },
    line(d, c, w, op = 1, cls = 'wm-k') { put(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls) },
    lit(d, op = 0.6, w = 0.55, cls = 'wm-shine') { k.line(d, SN, w, op, cls) },
    dark(d, op = 0.35, w = 0.5, cls = 'wm-k') { k.line(d, SH, w, op, cls) },
    // a round rod along a path: shaded underside, body, lit top line
    rod(d, c, w, { cls = 'wm-k', hi = 0.55, lo = 0.3, off = 0.3 } = {}) {
      k.line(mv(d, off * 0.6, off), c, w, 1, cls)
      k.line(mv(d, off * 0.6, off), SH, w, lo, cls)
      k.line(d, c, w, 1, cls)
      if (hi) k.line(mv(d, -w * 0.14, -w * 0.18), SN, w * 0.32, hi, cls)
    },
    // a raised round badge disc sitting on top of the object (contact shadow, short wall, face, rim light)
    badge(cx, cy, r, c, cls = 'wm-s') {
      put(ell(cx + 0.5, cy + 0.9, r + 0.2, r * 0.92), { fill: SH, 'fill-opacity': 0.16 }, cls)
      put(ell(cx + 0.25, cy + 0.5, r), { fill: SH, 'fill-opacity': 0.18 }, cls)
      k.slab(ell(cx, cy, r), c, { dx: 0.25, dy: 0.55, cls, g: 1, ws: 0.36, rim: 0.2 })
      k.line(`M${q(cx - r * 0.66, cy - r * 0.18)}A${f(r * 0.7)} ${f(r * 0.7)} 0 0 1 ${q(cx - r * 0.16, cy - r * 0.68)}`, SN, 0.45, 0.65, 'wm-shine')
    },
    nodes: () => [['defs', {}, defs.filter(g => used.has(+g[1].id.split('-').pop()))], ...out],
  }
  return k
}

// the block along an axis rising to the upper right: centre C, u along it, v across it (towards the lower right)
const A = -38 * Math.PI / 180, C = [11.4, 11.2], U = [Math.cos(A), Math.sin(A)], V = [-Math.sin(A), Math.cos(A)]
const at = (s, w) => [C[0] + U[0] * s + V[0] * w, C[1] + U[1] * s + V[1] * w]
const box = (s0, s1, w, r) => rpoly([at(s0, -w), at(s1, -w), at(s1, w), at(s0, w)], r)
export default function render() {
  const k = kit('eraser')
  const PINK = col('c1', '#F59AB2'), BLUE = col('c3', '#8EC9FF'), WHITE = col('tint', '#FDE9EE')
  const T = [0.5, 1.9]
  k.ground(12.4, 21.3, 8.8, 1.2)
  // the rubber block
  k.slab(box(-8.4, 8.4, 3.6, [1.5, 1.5, 1.5, 1.5]), PINK, { dx: T[0], dy: T[1], n: 6, rim: 0.22 })
  // the worn rubbing end a little paler
  k.put(box(-8.4, -6.6, 3.6, [1.5, 0.2, 0.2, 1.5]), { fill: SN, 'fill-opacity': 0.14 })
  // the sleeve (A), wrapped a hair proud of the rubber, with its own wall and a white stripe
  const SL = box(-1.4, 8.6, 3.85, [0.35, 1.6, 1.6, 0.35])
  k.put(mv(box(-1.4, -0.6, 3.85, 0.3), 0.2, 0.45), { fill: SH, 'fill-opacity': 0.2 }, 'wm-a')
  k.slab(SL, BLUE, { dx: T[0], dy: T[1], n: 6, cls: 'wm-a', rim: 0.22 })
  const ST = rpoly([at(2.2, -3.85), at(3.6, -3.85), at(3.6, 3.85), at(2.2, 3.85)], 0.1)
  k.put(ST, { fill: WHITE }, 'wm-a')
  k.put(poly(at(2.2, 3.85), at(3.6, 3.85), [at(3.6, 3.85)[0] + T[0], at(3.6, 3.85)[1] + T[1]], [at(2.2, 3.85)[0] + T[0], at(2.2, 3.85)[1] + T[1]]), { fill: WHITE }, 'wm-a')
  k.put(poly(at(2.2, 3.85), at(3.6, 3.85), [at(3.6, 3.85)[0] + T[0], at(3.6, 3.85)[1] + T[1]], [at(2.2, 3.85)[0] + T[0], at(2.2, 3.85)[1] + T[1]]), { fill: SH, 'fill-opacity': 0.3 }, 'wm-a')
  k.put(ST, { fill: k.url(0) }, 'wm-a')
  // lit edges along the upper-left side of rubber and sleeve, shade along the sleeve's lower edge
  k.lit(`M${q(...at(-7.4, -3.05))}L${q(...at(-2.2, -3.05))}`, 0.75, 0.6)
  k.lit(`M${q(...at(-7.9, -2.4))}L${q(...at(-7.9, 1.8))}`, 0.5, 0.5)
  k.lit(`M${q(...at(-0.6, -3.3))}L${q(...at(7, -3.3))}`, 0.75, 0.6, 'wm-a')
  k.dark(`M${q(...at(-0.9, -3.4))}L${q(...at(-0.9, 3.4))}`, 0.22, 0.45, 'wm-a')
  // two rubber crumbs by the rubbing end
  for (const [x, y, r] of [[2.9, 19.9, 0.75], [1.6, 21, 0.5]]) {
    k.put(ell(x + 0.15, y + 0.3, r, r * 0.8), { fill: SH, 'fill-opacity': 0.2 }, 'wm-deco')
    k.put(ell(x, y, r, r * 0.8), { fill: PINK }, 'wm-deco')
    k.put(ell(x, y, r, r * 0.8), { fill: k.url(1) }, 'wm-deco')
  }
  return k.nodes()
}
