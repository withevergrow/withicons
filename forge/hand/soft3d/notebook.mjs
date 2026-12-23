// forge/hand/soft3d/notebook.mjs — a clean front-facing soft 3D spiral notebook: a blue cover over a cream page block, four silver spiral rings down the left spine and a raised cream label, drawn exactly like the notebook of soft3d notebook-pen (without the pen) so the pair is consistent. Replaces the blue blob with odd tabs.
// Roles: cover c1, pages c4, label c3, rings tint. Motion: body wm-k (rocks on its spine), rings wm-a, shadow, shine.

// ---- a small soft3d hand toolkit (inlined per file): contact shadow, lower-right wall, face + light gradient, lit / shaded
// edges, raised parts with occlusion, round rods with a shaded underside and a lit top line
const f = n => { const v = Math.round(n * 100) / 100; return String(Object.is(v, -0) ? 0 : v) }
const col = (r, hex) => `var(--with-soft3d-${r}, ${hex})`
const SH = col('shadow', '#1D2130'), SN = col('shine', '#FFFFFF')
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

export default function render() {
  const k = kit('notebook')
  const C1 = col('c1', '#3D7BE0'), PAGE = col('c4', '#FFF6E2'), LABEL = col('c3', '#FFF6E2'), MET = col('tint', '#D9DEE8')
  const X = 1.4
  k.ground(12.4, 21.5, 8.6, 1.2)
  // page block and cover
  k.slab(rr(5.3 + X, 3.2, 12.6, 17.2, [0.6, 1.8, 1.8, 0.6]), PAGE, { dx: 0.3, dy: 0.6, rim: 0.3 })
  k.slab(rr(4.2 + X, 2.4, 12.6, 17.2, [1.2, 1.8, 1.8, 1.2]), C1, { dx: 0.15, dy: 0.5 })
  k.lit(`M${q(5 + X, 17.6)}L${q(5 + X, 4.2)}Q${q(5 + X, 3.15)} ${q(6.05 + X, 3.15)}L${q(15 + X, 3.15)}`, 0.6, 0.55)
  k.dark(`M${q(16.25 + X, 5)}L${q(16.25 + X, 17.4)}`, 0.16, 0.5)
  // label on the cover
  k.raise(rr(8.6 + X, 5.6, 5.8, 3.2, 0.8), LABEL, { lift: 0.3 })
  k.line(`M${q(9.8 + X, 7.2)}L${q(13.2 + X, 7.2)}`, SH, 0.5, 0.3)
  // spiral rings over the spine (A)
  for (const y of [5, 8.4, 11.8, 15.2]) k.rod(`M${q(3.2 + X, y)}L${q(6.6 + X, y)}`, MET, 1.05, { cls: 'wm-a', hi: 0.8, off: 0.25 })
  return k.nodes()
}
