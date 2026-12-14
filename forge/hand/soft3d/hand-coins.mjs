// forge/hand/soft3d/hand-coins.mjs — an open hand palm-up seen from the side (cuff at the left, flat palm, stacked fingers curling up at the tips, thumb raised at the front) holding a neat stack of four gold coins, with one more coin dropping in from above. Replaces the floating stack behind a stiff hand.
// Roles: skin c1, finger creases c3, coins c2, coin rims c4, cuff tint. Motion: hand wm-k, coins wm-a (they lift a beat later), shadow, shine.

// ---- a small soft3d hand toolkit (inlined per file): contact shadow, lower-right wall, face + light gradient, lit / shaded
// edges, raised parts with occlusion, round rods with a shaded underside and a lit top line
const f = n => { const v = Math.round(n * 100) / 100; return String(Object.is(v, -0) ? 0 : v) }
const col = (r, hex) => `var(--with-soft3d-${r}, ${hex})`
const SH = col('shadow', '#775B45'), SN = col('shine', '#FFFFFF')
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
  const k = kit('hand-coins')
  const SKIN = col('c1', '#F2C29A'), CREASE = col('c3', '#C98A5A'), GOLD = col('c2', '#E3B341'), RIM = col('c4', '#8A6A1C'), CUFF = col('tint', '#E4EAF2')
  k.ground(12.2, 21.6, 9.6, 1.15)
  // the hand: palm and stacked fingers in one silhouette, the fingertips curling up at the right
  const HAND = 'M4.4 15.1C7 15.5 8.6 15.9 10.6 15.9L17.4 15.9C19 15.9 19.9 15.3 20.4 14.3C20.9 13.3 22.6 13.4 22.6 14.9C22.6 17.6 21 19.9 18.1 20.4L11.6 21C8.6 21.2 6.2 21.2 4.4 21.1Z'
  k.slab(HAND, SKIN, { dx: 0.4, dy: 0.7, rim: 0.2 })
  k.line('M13.4 17.7C16.4 17.8 19.6 17.6 21.6 16.3', CREASE, 0.55, 0.7)
  k.line('M12.8 19.5C15.6 19.5 18 19.3 20.1 18.7', CREASE, 0.5, 0.55)
  k.lit('M21.2 14.1Q21.6 13.9 21.8 14.4', 0.7, 0.5)
  // the cuff
  k.slab(rr(1.3, 14.2, 3.4, 6.9, 1.1), CUFF, { dx: 0.35, dy: 0.6, rim: 0.25 })
  k.lit('M2.2 15.4L2.2 19.8', 0.7, 0.55)
  // a coin seen from slightly above: ridged side band, face, rim ring
  const coin = (x, yb, rx = 4, ry = 1.4, t = 1.45, top = false) => {
    const yt = yb - t
    const SIDE = `M${q(x - rx, yt)}L${q(x - rx, yb)}A${f(rx)} ${f(ry)} 0 0 0 ${q(x + rx, yb)}L${q(x + rx, yt)}Z`
    k.put(SIDE, { fill: GOLD }, 'wm-a')
    k.put(SIDE, { fill: SH, 'fill-opacity': 0.14 }, 'wm-a')
    let rg = ''
    for (let i = -3; i <= 3; i++) { const xx = x + i * rx / 3.7, yy = yb + ry * Math.sqrt(Math.max(0, 1 - ((xx - x) / rx) ** 2)); rg += `M${q(xx, yy - t + 0.25 + ry * 0.2)}L${q(xx, yy - 0.2)}` }
    k.line(rg, RIM, 0.34, 0.6, 'wm-a')
    k.line(`M${q(x - rx, yb)}A${f(rx)} ${f(ry)} 0 0 0 ${q(x + rx, yb)}`, RIM, 0.4, 0.55, 'wm-a')
    k.line(`M${q(x - rx + 0.3, yt + 0.5)}A${f(rx)} ${f(ry)} 0 0 0 ${q(x + rx - 0.3, yt + 0.5)}`, SN, 0.3, 0.45, 'wm-a')
    k.put(ell(x, yt, rx, ry), { fill: GOLD }, 'wm-a')
    k.put(ell(x, yt, rx, ry), { fill: k.url(1) }, 'wm-a')
    k.put(ell(x, yt, rx * 0.72, ry * 0.68), { fill: 'none', stroke: RIM, 'stroke-width': 0.35, 'stroke-opacity': 0.45 }, 'wm-a')
    if (top) k.put(`M${q(x, yt - 0.75)}Q${q(x + 0.18, yt - 0.15)} ${q(x + 1.3, yt)}Q${q(x + 0.18, yt + 0.15)} ${q(x, yt + 0.75)}Q${q(x - 0.18, yt + 0.15)} ${q(x - 1.3, yt)}Q${q(x - 0.18, yt - 0.15)} ${q(x, yt - 0.75)}Z`, { fill: SN, 'fill-opacity': 0.95 }, 'wm-shine')
  }
  // contact shade of the stack on the palm, then the stack bottom to top
  k.put(ell(14.9, 16.6, 4.4, 1.1), { fill: SH, 'fill-opacity': 0.2 }, 'wm-a')
  ;[[14.5, 0], [14.85, 1], [14.4, 2], [14.7, 3]].forEach(([x, i]) => coin(x, 16.1 - i * 1.45, 4, 1.4, 1.45, i === 3))
  k.lit('M11.4 10.2Q12.4 9.3 14.2 9.2', 0.7, 0.45, 'wm-shine')
  // one coin dropping in, face on and a little turned
  const CX = 18.7, CY = 4.1
  k.slab(ell(CX, CY, 2.3, 2.7), GOLD, { dx: 0.5, dy: 0.35, cls: 'wm-a', g: 1, ws: 0.3, rim: 0.25 })
  k.put(ell(CX, CY, 1.5, 1.85), { fill: 'none', stroke: RIM, 'stroke-width': 0.4, 'stroke-opacity': 0.5 }, 'wm-a')
  k.lit(`M${q(CX - 1.35, CY - 0.5)}Q${q(CX - 1.1, CY - 1.8)} ${q(CX - 0.1, CY - 1.95)}`, 0.75, 0.45)
  // the thumb, raised at the front and resting against the stack
  k.rod('M7.1 16.9L10.2 13.3', SKIN, 2.9, { hi: 0.7, off: 0.35 })
  k.line('M8.4 17.6Q9.6 16.9 10.6 15.7', CREASE, 0.45, 0.45)
  return k.nodes()
}
