// forge/hand/soft3d/notebook-pen.mjs — a soft 3D notebook with a pen: a front-facing blue spiral notebook (silver rings down the spine, cream label) and a slim yellow pen lying at an angle over its lower-right corner, with a silver cone and a dark nib that stays clearly visible, instead of the red blob that hid the cover.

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
  const k = kit('notebook-pen')
  const C1 = col('c1', '#3D7BE0'), C2 = col('c2', '#F2B33D'), C3 = col('c3', '#FFF6E2'), C4 = col('c4', '#E2574C')
  const MET = col('tint', '#D9DEE8'), INK = col('ink', '#2A2F3D')
  k.ground(12.6, 21.5, 9, 1.2)
  // page block and cover
  k.slab(rr(5.3, 3.2, 12.6, 17.2, [0.6, 1.8, 1.8, 0.6]), C3, { dx: 0.3, dy: 0.6, rim: 0.3 })
  k.slab(rr(4.2, 2.4, 12.6, 17.2, [1.2, 1.8, 1.8, 1.2]), C1, { dx: 0.15, dy: 0.5 })
  k.lit('M5 17.6L5 4.2Q5 3.15 6.05 3.15L15 3.15', 0.6, 0.55)
  // label on the cover
  k.raise(rr(8.6, 5.6, 5.8, 3.2, 0.8), C3, { lift: 0.3 })
  k.line('M9.8 7.2L13.2 7.2', SH, 0.5, 0.3)
  // spiral rings over the spine
  for (const y of [5, 8.4, 11.8, 15.2]) k.rod(`M${q(3.2, y)}L${q(6.6, y)}`, MET, 1.05, { cls: 'wm-k', hi: 0.8, off: 0.25 })
  // the pen (S): from the cap at the upper right down to the nib over the cover's lower right
  const E = [21, 7.4], T = [11.3, 17.6]
  const ux = (T[0] - E[0]) / Math.hypot(T[0] - E[0], T[1] - E[1]), uy = (T[1] - E[1]) / Math.hypot(T[0] - E[0], T[1] - E[1])
  const at = t => [E[0] + ux * t, E[1] + uy * t], L = Math.hypot(T[0] - E[0], T[1] - E[1])
  const side = (p, w) => [[p[0] - uy * w, p[1] + ux * w], [p[0] + uy * w, p[1] - ux * w]]
  const W = 1.25
  // shadow of the pen on the cover
  k.line(`M${q(...at(1.2))}L${q(...at(L - 0.6))}`, SH, 2.2, 0.18, 'wm-s')
  k.put(mv(`M${q(...at(0.9))}L${q(...at(L - 0.4))}`, 0.45, 0.6), { fill: 'none', stroke: SH, 'stroke-width': 1.6, 'stroke-opacity': 0.16, 'stroke-linecap': 'round' }, 'wm-s')
  // barrel
  const b0 = at(0.9), b1 = at(L - 3.4)
  k.rod(`M${q(...b0)}L${q(...b1)}`, C2, W * 2, { cls: 'wm-s', hi: 0.7, off: 0.3 })
  // cap end and clip
  k.rod(`M${q(...at(0.9))}L${q(...at(3.2))}`, C4, W * 2, { cls: 'wm-s', hi: 0.6, off: 0.3 })
  // silver cone and the nib
  const [c0a, c0b] = side(b1, W), [c1a, c1b] = side(at(L - 1.2), 0.45)
  k.put(poly(c0a, c1a, c1b, c0b), { fill: MET }, 'wm-s')
  k.put(poly(c0a, c1a, c1b, c0b), { fill: k.url(0) }, 'wm-s')
  k.put(poly(...side(at(L - 3.4), W).reverse().slice(0, 1), c1b, c0b), { fill: SH, 'fill-opacity': 0.2 }, 'wm-s')
  k.put(poly(c1a, T, c1b), { fill: INK }, 'wm-s')
  k.line(`M${q(...side(b1, W)[0])}L${q(...side(b1, W)[1])}`, SH, 0.35, 0.35, 'wm-s')
  return k.nodes()
}
