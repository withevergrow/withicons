// forge/hand/soft3d/pin-off.mjs — the same glossy push pin as soft3d pin (domed head, grip, collar, steel needle at 45 degrees), whole and uncut, with a small raised red 'no' badge disc sitting in the empty lower-right corner.
// Roles: plastic c1, needle c2, badge accent. Motion: body wm-k, needle wm-a, badge wm-s, shadow, shine.

// ---- a small soft3d hand toolkit (inlined per file): contact shadow, lower-right wall, face + light gradient, lit / shaded
// edges, raised parts with occlusion, round rods with a shaded underside and a lit top line
const f = n => { const v = Math.round(n * 100) / 100; return String(Object.is(v, -0) ? 0 : v) }
const col = (r, hex) => `var(--with-soft3d-${r}, ${hex})`
const SH = col('shadow', '#6E1212'), SN = col('shine', '#FFFFFF')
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

// the pin along a 45 degree axis: head top centre H, axis d towards the needle tip, p across it (towards the lower right)
const H = [17.2, 6.4], DV = [-Math.SQRT1_2, Math.SQRT1_2], PV = [Math.SQRT1_2, Math.SQRT1_2]
const at = (s, w) => [H[0] + DV[0] * s + PV[0] * w, H[1] + DV[1] * s + PV[1] * w]
// a profile section from s0 to s1 with half widths w0 (top) and w1 (bottom), corner radii r0 (top) and r1 (bottom)
const sec = (s0, s1, w0, w1, r0, r1) => rpoly([at(s0, -w0), at(s0, w0), at(s1, w1), at(s1, -w1)], [r0, r0, r1, r1])
function drawPin(k, RED, MET) {
  const L = 17.2
  k.ground(11.6, 21.3, 8.4, 1.15)
  // the needle (A): a slim steel rod tapering to a point at the lower left
  const tip = at(L, 0)
  const ND = poly(at(10.2, -0.62), at(10.2, 0.62), at(L - 1.6, 0.42), tip, at(L - 1.6, -0.42))
  k.put(mv(ND, 0.35, 0.55), { fill: SH, 'fill-opacity': 0.16 }, 'wm-a')
  k.put(ND, { fill: MET }, 'wm-a')
  k.put(ND, { fill: k.url(3) }, 'wm-a')
  k.line(`M${q(...at(10.6, -0.2))}L${q(...at(L - 1.2, -0.12))}`, SN, 0.3, 0.8, 'wm-a')
  // collar disc, grip and domed head, bottom to top so each overlaps the one below
  const COL = sec(8.6, 10.4, 3.9, 3.7, 0.8, 0.8)
  k.slab(COL, RED, { dx: 0.35, dy: 0.5, g: 3, rim: 0.25 })
  const GRIP = sec(3.6, 8.9, 2.45, 1.85, 0.4, 0.4)
  k.slab(GRIP, RED, { dx: 0.3, dy: 0.45, g: 3, rim: 0.22 })
  k.put(sec(8.1, 8.9, 2.0, 1.9, 0.2, 0.2), { fill: SH, 'fill-opacity': 0.22 })
  const HEAD = sec(0, 4, 4.6, 4.4, 1.9, 1.1)
  k.slab(HEAD, RED, { dx: 0.45, dy: 0.65, g: 3, rim: 0.25 })
  k.put(sec(3.2, 4, 4.3, 4.4, 0.4, 1.1), { fill: SH, 'fill-opacity': 0.16 })
  // one long specular streak down the lit side of the head, a short one on the grip and on the collar
  k.lit(`M${q(...at(0.9, -3.3))}L${q(...at(2.9, -3.3))}`, 0.9, 0.85)
  k.lit(`M${q(...at(0.55, -1.6))}L${q(...at(0.55, 1.4))}`, 0.45, 0.45)
  k.lit(`M${q(...at(4.6, -1.6))}L${q(...at(7.8, -1.25))}`, 0.6, 0.45)
  k.lit(`M${q(...at(9.15, -3.0))}L${q(...at(9.15, -1.2))}`, 0.6, 0.4)
}

export default function render() {
  const k = kit('pin-off')
  drawPin(k, col('c1', '#E23B3B'), col('c2', '#C9CED6'))
  // the "no" badge: a raised red disc with a white diagonal bar
  const cx = 18.3, cy = 17.6, r = 3.4
  k.badge(cx, cy, r, col('accent', '#E8392E'))
  k.line(`M${q(cx - r * 0.42, cy + r * 0.42)}L${q(cx + r * 0.42, cy - r * 0.42)}`, SH, 1.3, 0.25, 'wm-s')
  k.line(`M${q(cx - r * 0.46, cy + r * 0.36)}L${q(cx + r * 0.4, cy - r * 0.5)}`, SN, 1.25, 1, 'wm-s')
  return k.nodes()
}
