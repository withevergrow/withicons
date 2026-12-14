// forge/hand/soft3d/love-scroll.mjs — a soft 3D love letter scroll: an upright parchment sheet between two rolled ends, a raised red heart wax seal on it, and a blue quill feather leaning on its right with a dark nib at the foot, instead of the muddy pale scroll with a red feather.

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
  const k = kit('love-scroll')
  const C1 = col('c1', '#F4E3C1'), C2 = col('c2', '#E0344A'), C4 = col('c4', '#3E8EDB'), INK = col('ink', '#3A2418')
  k.ground(11.6, 21.8, 9, 1.15)
  // sheet
  k.slab(rr(4.4, 4.4, 11.4, 14.6, 0), C1, { dx: 0.15, dy: 0, rim: 0.3 })
  k.line('M7 8L13 8M7 16L11.2 16', INK, 0.5, 0.22)
  // rolled ends: cylinders with a curl at the left
  for (const y of [2.6, 17.6]) {
    k.slab(rr(3.2, y, 13.8, 2.8, 1.4), C1, { dx: 0.15, dy: 0.45, g: 2, rim: 0.34 })
    k.put(ell(4.6, y + 1.4, 1.1, 1.2), { fill: SH, 'fill-opacity': 0.18 })
    k.line(`M${q(4.6, y + 0.8)}A0.6 0.6 0 1 0 ${q(5.1, y + 1.6)}`, SH, 0.45, 0.4)
  }
  // heart wax seal (A)
  const HEART = 'M10.2 15.1C8.6 13.9 6.8 12.6 6.8 10.7C6.8 9.4 7.7 8.6 8.7 8.6C9.4 8.6 9.9 8.9 10.2 9.5C10.5 8.9 11 8.6 11.7 8.6C12.7 8.6 13.6 9.4 13.6 10.7C13.6 12.6 11.8 13.9 10.2 15.1Z'
  k.raise(HEART, C2, { lift: 0.5, cls: 'wm-a', g: 1, occ: 0.3 })
  k.lit('M7.8 10.2Q8 9.4 8.8 9.3', 0.85, 0.5, 'wm-a')
  // quill (S): a feather leaning on the right, nib at the foot
  const FEATHER = 'M14.4 16.4C14.2 10.8 16.6 5.6 21.4 2.2C21.8 7.8 19.6 13.2 14.4 16.4Z'
  k.put(mv(FEATHER, 0.35, 0.5), { fill: SH, 'fill-opacity': 0.22 }, 'wm-s')
  k.slab(FEATHER, C4, { dy: 0, cls: 'wm-s', rim: 0.25 })
  k.tone('M14.4 16.4C14.2 10.8 16.6 5.6 21.4 2.2C18.6 6.4 16.4 11.2 14.4 16.4Z', SN, 0.28, 'wm-s')
  k.line('M14.6 16C16.4 11.4 18.4 6.8 21.2 2.6', SN, 0.45, 0.75, 'wm-s')
  k.line('M16.7 12.3L15.6 11.6M18.3 8.9L17.3 8.1M19.4 13.2L18.3 12.9', SH, 0.35, 0.3, 'wm-s')
  k.line('M14.5 16.2L13.1 19.6', INK, 0.9, 1, 'wm-s')
  return k.nodes()
}
