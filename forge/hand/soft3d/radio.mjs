// forge/hand/soft3d/radio.mjs — a soft 3D retro radio, front-facing: a bright coral body with a cream speaker grille (slots in a dark rim) on the left, a cream tuning window with a red needle and a brown knob on the right, two little feet and a silver antenna with a ball tip, instead of the dark muddy brown box.

// ---- a small soft3d hand toolkit: the style's recipe (contact shadow, lower-right wall, face + light gradient, lit / shaded
// edges, raised parts with occlusion, round rods with a shaded underside and a lit top line)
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
// polygon with rounded corners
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

function kit(name) {
  const out = [], used = new Set(), gid = n => `wg-soft3d-${name}-${n}`, url = n => (used.add(n), `url(#${gid(n)})`)
  const stop = (o, c, op) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': op }]
  const defs = ['defs', {}, [
    // 0 face light from the upper left
    ['radialGradient', { id: gid(0), cx: 0.34, cy: 0.26, r: 0.92 }, [stop(0, SN, 0.58), stop(0.38, SN, 0.06), stop(0.7, SH, 0), stop(1, SH, 0.26)]],
    // 1 round body / sphere
    ['radialGradient', { id: gid(1), cx: 0.36, cy: 0.3, r: 0.78 }, [stop(0, SN, 0.6), stop(0.42, SN, 0.04), stop(0.75, SH, 0.06), stop(1, SH, 0.32)]],
    // 2 a horizontal cylinder (rolled across its height)
    ['linearGradient', { id: gid(2), x1: 0, y1: 0, x2: 0, y2: 1 }, [stop(0, SN, 0.2), stop(0.28, SN, 0.55), stop(0.55, SN, 0), stop(1, SH, 0.34)]],
  ]]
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
    nodes: () => [['defs', {}, defs[2].filter(g => used.has(+g[1].id.split('-').pop()))], ...out],
  }
  return k
}
export default function render() {
  const k = kit('radio')
  const C1 = col('c1', '#F2674A'), C2 = col('c2', '#9A5A34'), C3 = col('c3', '#E8392B'), C4 = col('c4', '#5C3A1E')
  const CR = col('tint', '#FFF3E0'), MET = col('edge', '#DCE1EA')
  k.ground(12.3, 21.6, 9.8, 1.2)
  // antenna
  k.rod('M15.5 8.4L19.6 3.4', MET, 1, { hi: 0.8, off: 0.25 })
  k.slab(ell(19.7, 3.2, 1.15), MET, { dx: 0.15, dy: 0.25, g: 1, rim: 0.3 })
  // feet
  k.slab(rr(5, 19, 2.6, 1.6, 0.6) + rr(16.4, 19, 2.6, 1.6, 0.6), C4, { dy: 0.3, rim: 0 })
  // body
  k.slab(rr(2.5, 7.8, 19, 12, 2.6), C1, { dx: 0.2, dy: 0.9 })
  k.lit('M3.2 17L3.2 10.6Q3.2 8.5 5.3 8.5L18.8 8.5', 0.7, 0.6)
  // speaker grille (A)
  k.raise(ell(8.3, 13.8, 3.9), C4, { lift: 0.3, cls: 'wm-a' })
  k.tone(ell(8.3, 13.65, 3.15), CR, 1, 'wm-a')
  k.tone(ell(8.3, 13.65, 3.15), k.url(0), 1, 'wm-a')
  for (const [y, h] of [[12, 2.1], [13.65, 2.75], [15.3, 2.1]]) k.line(`M${q(8.3 - h, y)}L${q(8.3 + h, y)}`, C2, 0.7, 0.85, 'wm-a')
  // tuning window with a needle
  k.tone(rr(13.6, 10.3, 6.2, 3, 0.8), SH, 0.3)
  k.tone(rr(13.75, 10.55, 5.9, 2.6, 0.7), CR)
  k.tone(rr(13.75, 10.55, 5.9, 2.6, 0.7), k.url(0))
  for (const x of [14.8, 15.9, 17, 18.1, 19.1]) k.line(`M${q(x, 11.1)}L${q(x, 11.8)}`, C4, 0.3, 0.5)
  k.line('M16.5 10.9L16.5 12.8', C3, 0.6)
  // knob
  k.raise(ell(16.7, 16.3, 1.8), C4, { lift: 0.4, g: 1 })
  k.line('M16.7 15.2L16.7 16.1', CR, 0.45, 0.85)
  k.slab(ell(19.8, 16.3, 0.7), C4, { dy: 0.25, g: 1, rim: 0 })
  return k.nodes()
}
