// COQUETTE family: icons that are a base object plus a modifier (calendar-off, folder-lock, message-square-x), composed
// from the exemplar builds. Two rules make them read:
//   - the base is always drawn WHOLE: no moat, bite or cut-out round the modifier;
//   - the modifier lies on top: a slash is one solid ribbon-red band; a corner badge a whole ribbon-red satin disc with a
//     lace-white glyph; a mark on a page, bubble or folder is ribbon-red satin; a lens, clock, padlock or cog is a tiny
//     exemplar of its own.
// FAMILY wins over the redraw chunks (_coquette-redraws.mjs), so older cut-back versions of a family live on here only.
import { parsePath } from '../kernel/geom.mjs'

const D2R = Math.PI / 180
export const rotP = (pts, deg, cx = 12, cy = 12) => { const c = Math.cos(deg * D2R), s = Math.sin(deg * D2R); return pts.map(([x, y]) => [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c]) }

// ---------------------------------------------------------------------------
// GLYPHS: strokes in a unit box (-1..1), drawn at any centre, half size and weight
const GLYPH = {
  plus: ['M0 -1 V1 M-1 0 H1'], minus: ['M-1 0 H1'], x: ['M-0.8 -0.8 L0.8 0.8 M0.8 -0.8 L-0.8 0.8'], check: ['M-1 0.05 L-0.3 0.75 L1 -0.7'],
  up: ['M0 1 V-1 M-0.85 -0.15 L0 -1 L0.85 -0.15'], down: ['M0 -1 V1 M-0.85 0.15 L0 1 L0.85 0.15'],
  right: ['M-1 0 H1 M0.15 -0.85 L1 0 L0.15 0.85'], left: ['M1 0 H-1 M-0.15 -0.85 L-1 0 L-0.15 0.85'],
  alert: ['M0 -1 V0.1 M0 1 V1.02'], question: ['M-0.62 -0.5 C-0.6 -1.2 0.7 -1.25 0.68 -0.45 C0.66 0.05 0 0.05 0 0.42 M0 1.1 V1.12'], info: ['M0 -1 V-0.98 M0 -0.15 V1'],
  code: ['M-0.4 -0.75 L-1.1 0 L-0.4 0.75 M0.4 -0.75 L1.1 0 L0.4 0.75'], terminal: ['M-0.9 -0.7 L-0.2 0 L-0.9 0.7 M0.2 0.75 H1'],
  ban: ['M-0.7 -0.7 L0.7 0.7'], chart: ['M-0.9 0.9 V0.1 M0 0.9 V-0.9 M0.9 0.9 V-0.35'], more: ['M-1 0 H-0.98 M0 0 H0.02 M1 0 H1.02'],
  chevL: ['M0.45 -1 L-0.5 0 L0.45 1'], chevR: ['M-0.45 -1 L0.5 0 L-0.45 1'], sync: ['M-1 -0.15 A1.02 1.02 0 0 1 0.75 -0.7 M0.95 -1.2 V-0.5 H0.25 M1 0.15 A1.02 1.02 0 0 1 -0.75 0.7 M-0.95 1.2 V0.5 H-0.25'],
  percent: ['M0.8 -0.9 L-0.8 0.9 M-0.75 -0.7 H-0.74 M0.75 0.7 H0.76'],
  dollar: ['M0.75 -0.55 C0.5 -1 -0.75 -1.05 -0.75 -0.4 C-0.75 0.2 0.75 -0.1 0.75 0.5 C0.75 1.1 -0.6 1.05 -0.8 0.5 M0 -1.3 V1.3'],
}
export function glyph(k, kind, cx, cy, r, w) {
  const subs = GLYPH[kind].flatMap(d => {
    const dd = d.replace(/([MLHVCA])([^MLHVCA]*)/g, (m, c, a) => {
      const n = (a.match(/-?[\d.]+/g) || []).map(Number), X = v => cx + v * r, Y = v => cy + v * r
      if (c === 'H') return 'H' + X(n[0]); if (c === 'V') return 'V' + Y(n[0])
      if (c === 'A') return `A${n[0] * r} ${n[1] * r} ${n[2]} ${n[3]} ${n[4]} ${X(n[5])} ${Y(n[6])}`
      return c + n.map((v, i) => i % 2 ? Y(v) : X(v)).join(' ')
    })
    // dots ("M0 1 V1.02") are kept as points
    return dd.split(/(?=M)/).flatMap(c => { const s = parsePath(c); if (s.length) return s; const n = c.match(/-?[\d.]+/g).map(Number); return [{ pts: [[n[0], n[1]]], closed: false }] })
  })
  return k.union(subs.map(s => k.tube(s.pts, w, s.closed)))
}
// a ribbon-red mark lying on the object
export const mark = (k, kind, cx = 12, cy = 12, r = 3.2, w = 2.3) => k.satin(glyph(k, kind, cx, cy, r, w), { plate: 'S' })
// a corner badge: a whole satin disc, a lace-white glyph
export const badge = (k, kind, cx = 18, cy = 17.8, R = 4.4) => [k.satin(k.disc(cx, cy, R), { plate: 'S' }), k.fill(glyph(k, kind, cx, cy, R * (kind === 'plus' || kind === 'minus' ? 0.5 : 0.44), 1.45), 'edge', { plate: 'S' })]
export const slash = (k, a = 3.4, b = 20.6, w = 2.5) => k.satin(k.seg(a, a, b, b, w), { plate: 'S' })
// little exemplars used as modifiers
export const lens = (k, cx, cy, r = 3.4) => [
  k.rose(k.seg(cx + r * 0.8, cy + r * 0.8, cx + r * 1.65, cy + r * 1.65, 2.2), { plate: 'S' }),
  k.gold(k.disc(cx, cy, r + 0.7), { plate: 'S' }), k.cream(k.disc(cx, cy, r - 0.75), { plate: 'S', ow: 0.4 }),
]
export const miniClock = (k, cx = 17.6, cy = 17.6, r = 4.7) => [k.gold(k.disc(cx, cy, r), { plate: 'S' }), k.cream(k.disc(cx, cy, r - 1.25), { plate: 'S', ow: 0.4 }), k.ink(k.tube([[cx, cy - r * 0.5], [cx, cy], [cx + r * 0.36, cy + r * 0.22]], 0.95), 0, { plate: 'S' })]
export const miniLock = (k, cx, cy, s = 1) => [
  k.gold(k.tube(`M${cx - 1.7 * s} ${cy} V${cy - 1.6 * s} A${1.7 * s} ${1.7 * s} 0 0 1 ${cx + 1.7 * s} ${cy - 1.6 * s} V${cy}`, 1.4 * s), { plate: 'S', ow: 0.4 }),
  k.satin(k.rr(cx - 3.1 * s, cy - 0.7 * s, cx + 3.1 * s, cy + 4.1 * s, 1.2 * s), { plate: 'S' }), k.fill(k.heartShape(cx, cy + 1.8 * s, 2.3 * s), 'edge', { plate: 'S' }),
]
export const cog = (k, cx, cy, r = 3.2) => {
  const t = Array.from({ length: 8 }, (_, i) => k.seg(cx + r * 0.6 * Math.cos(i * 45 * D2R), cy + r * 0.6 * Math.sin(i * 45 * D2R), cx + (r + 0.75) * Math.cos(i * 45 * D2R), cy + (r + 0.75) * Math.sin(i * 45 * D2R), r * 0.52))
  return [k.gold(k.union(k.disc(cx, cy, r), t), { plate: 'S' }), k.cream(k.disc(cx, cy, r * 0.42), { plate: 'S', ow: 0.4 })]
}
export const miniKey = (k, cx, cy, s = 1) => [
  k.gold(k.union(k.tube([[cx, cy], [cx + 5.6 * s, cy]], 1.7 * s), k.tube([[cx + 5.2 * s, cy], [cx + 5.2 * s, cy + 1.9 * s]], 1.5 * s), k.disc(cx - 1 * s, cy, 2.7 * s)), { plate: 'S' }),
  k.cream(k.disc(cx - 1 * s, cy, 1.1 * s), { plate: 'S', ow: 0.4 }),
]
// a pencil lying at 45 degrees, its tip at (x, y)
export const miniPen = (k, x, y, L = 9, w = 3.4) => {
  const R = p => rotP(p, 45, x, y), h = w / 2
  return [
    k.gold(k.poly(R([[x, y + 0.4], [x - h, y - w * 0.95], [x + h, y - w * 0.95]]), 0.25), { plate: 'S', ow: 0.5 }),
    k.body(k.poly(R([[x - h, y - L], [x + h, y - L], [x + h, y - w * 0.85], [x - h, y - w * 0.85]]), 0.4), { plate: 'S', ow: 0.55 }),
    k.satin(k.poly(R([[x - h, y - L], [x + h, y - L], [x + h, y - L + 2.1], [x - h, y - L + 2.1]]), 0.5), { plate: 'S', ow: 0.5 }),
  ]
}
export const miniStar = (k, cx, cy, R = 4.2) => k.gold(k.star(cx, cy, R, R * 0.5, 0.5), { plate: 'S' })
export const twinkle = (k, cx, cy, R, mat = 'gold') => {
  const pts = []
  for (let i = 0; i < 4; i++) for (let t = 0; t < 8; t++) { const u = t / 8, a = (i * 90 - 90) * D2R, b = a + Math.PI / 2, q = 0.12, m = 1 - u; pts.push([cx + R * (m * m * Math.cos(a) + u * u * Math.cos(b) + 2 * m * u * q * (Math.cos(a) + Math.cos(b))), cy + R * (m * m * Math.sin(a) + u * u * Math.sin(b) + 2 * m * u * q * (Math.sin(a) + Math.sin(b)))]) }
  return { f: k.poly(pts, 0.35), mat: mat === 'red' ? 'ribbon' : mat, plate: 'S', ow: 0.45 }
}

// ---------------------------------------------------------------------------
// BASES, whole (exemplar builds)
const P = {
  bubble: 'M3 21 V5.5 A2 2 0 0 1 5 3.5 H19 A2 2 0 0 1 21 5.5 V15.5 A2 2 0 0 1 19 17.5 H6.5 Z',
  round: 'M8 19.29 A9 9 0 1 0 4.71 16 L2.5 21.5 Z',
  shield: 'M12 21.5 C7.5 19.8 4.5 16.5 4.5 12 V5.5 L12 2.5 L19.5 5.5 V12 C19.5 16.5 16.5 19.8 12 21.5 Z',
  phone: 'M3 5 A2 2 0 0 1 5 3 H8 A1.5 1.5 0 0 1 9.5 4.5 V6 C9.5 7.25 8.5 7.25 8.5 8.5 A7 7 0 0 0 15.5 15.5 C16.75 15.5 16.75 14.5 18 14.5 H19.5 A1.5 1.5 0 0 1 21 16 V19 A2 2 0 0 1 19 21 A16 16 0 0 1 3 5 Z',
  pin: 'M19.5 10 C19.5 14.5 15.5 18.5 12 21.5 C8.5 18.5 4.5 14.5 4.5 10 A7.5 7.5 0 0 1 19.5 10 Z',
  bookmark: 'M7.5 3.6 H16.5 A2 2 0 0 1 18.5 5.6 V20.5 L12 16.5 L5.5 20.5 V5.6 A2 2 0 0 1 7.5 3.6 Z',
}
export const base = {
  sq: k => k.body(k.path(P.bubble)),
  ro: k => k.body(k.path(P.round)),
  file: (k, bow = true) => [k.cream(k.poly([[5, 3], [13.6, 3], [19, 8.4], [19, 21], [5, 21]], 2)), k.body(k.poly([[13.4, 3.4], [13.4, 8.6], [18.6, 8.6]], 0.7), { plate: 'A' })],
  fileBow: k => k.bow(6.3, 4.8, 0.62, -18),
  folder: k => [k.rose(k.union(k.rr(2.5, 5, 21.5, 19.5, 2.2), k.rr(2.5, 3.6, 10.4, 8, 1.8)), { plate: 'K' }), k.cream(k.rr(4.6, 7, 19.4, 14, 1), { plate: 'A' }), k.body(k.rr(2.5, 9.4, 21.5, 20.5, 2.2))],
  cal: (k, ...m) => { const p = k.rr(3, 5, 21, 21, 2.6); return [k.cream(p), k.body(k.inter(p, k.rect(2, 4, 22, 9.6))), ...m, k.gold(k.union(k.pill(7, 2.6, 9.2, 7.2), k.pill(14.8, 2.6, 17, 7.2)), { plate: 'A' })] },
  days: k => k.fill(k.union([[7.6, 13.4], [12, 13.4], [16.4, 13.4], [7.6, 17.4], [12, 17.4], [16.4, 17.4]].map(([x, y]) => k.disc(x, y, 0.95))), 'c2'),
  mail: (k, seal = true) => [k.cream(k.rr(2.5, 5.5, 21.5, 19.5, 2.4)), k.ink('M4 18 L9.6 12.8 M20 18 L14.4 12.8', 0.8), k.lace('M3.9 7 L12 13.4 L20.1 7', 0.72), k.body(k.poly([[2.9, 6.1], [21.1, 6.1], [12, 13]], 1.3)), seal ? k.heart(12, 12.6, 5.4, 0, { plate: 'K' }) : null],
  bell: k => [k.gold(k.disc(12, 19.6, 1.9), { plate: 'A' }), k.body(k.path('M4.5 17.6 C5.6 16.4 6.2 15.2 6.2 13 V11.2 A5.8 5.8 0 0 1 17.8 11.2 V13 C17.8 15.2 18.4 16.4 19.5 17.6 Z')), k.rose(k.pill(3.6, 16.2, 20.4, 18.8), { plate: 'K' }), k.bow(12, 4.4, 0.74, 0, { plate: 'K' })],
  clip: k => [k.body(k.rr(4.5, 4.5, 19.5, 21.5, 2.4)), k.cream(k.rr(6.7, 7.8, 17.3, 19.5, 1)), k.gold(k.rr(8.4, 2.4, 15.6, 6.7, 1.4), { plate: 'A' }), k.fill(k.pill(10.4, 3.7, 13.6, 4.9), 'c2', { plate: 'A' })],
  clipBow: k => k.bow(5.4, 5.6, 0.55, -18),
  clock: (k, hands = true) => [k.gold(k.disc(12, 12.2, 9.4)), k.cream(k.disc(12, 12.2, 7.5), { ow: 0.5 }), k.fill(k.union(k.disc(12, 6.4, 0.75), k.disc(17.8, 12.2, 0.75), k.disc(12, 18, 0.75), k.disc(6.2, 12.2, 0.75)), 'c2'), hands ? [k.satin(k.tube('M12 7.7 V12.2 L15.4 14.1', 1.7), { plate: 'A' }), k.pearl(12, 12.2, 1, { plate: 'A' })] : null],
  alarm: (k, hands = true) => [k.gold(k.tube('M7.4 17.6 L5 20.6 M16.6 17.6 L19 20.6', 2), { plate: 'A' }), k.gold(k.union(k.path('M2.9 7.6 A3 3 0 0 1 7.6 2.9 Z'), k.path('M16.4 2.9 A3 3 0 0 1 21.1 7.6 Z')), { plate: 'A' }), k.body(k.disc(12, 12.8, 7.6)), k.cream(k.disc(12, 12.8, 5.4), { ow: 0.5 }), hands ? [k.ink('M12 9.4 V12.8 L14.6 14.3', 1.1, { plate: 'A' }), k.pearl(12, 12.8, 0.7, { plate: 'A' })] : null],
  timer: (k, hands = true) => [k.gold(k.union(k.rr(9.8, 2.2, 14.2, 4.2, 1), k.rect(11.2, 3.6, 12.8, 6)), { plate: 'A' }), k.gold(k.seg(17.6, 6.8, 18.8, 5.6, 2), { plate: 'A' }), k.body(k.disc(12, 13.6, 8)), k.cream(k.disc(12, 13.6, 5.9), { ow: 0.5 }), hands ? [k.satin(k.tube('M12 13.6 L14.8 10.8', 1.6), { plate: 'A' }), k.pearl(12, 13.6, 1, { plate: 'A' })] : null],
  phone: k => k.body(k.grow(k.path(P.phone), 0.9)),
  person: k => [k.body(k.path('M2.6 21 C2.6 16.6 5.8 14 9.6 14 C13.4 14 16.6 16.6 16.6 21 Z')), k.pearls('M6.4 16.2 Q9.6 19.2 12.8 16.2', 0.74, { step: 1.9 }), k.body(k.disc(9.6, 8.4, 4.1)), k.bow(6, 4.9, 0.56, -22)],
  roundPerson: k => [k.body(k.path('M2.4 21 C2.4 16.8 5.4 14.6 9.6 14.6 C13.8 14.6 16.8 16.8 16.8 21 Z')), k.lace('M6.6 15.6 Q9.6 18 12.6 15.6', 0.66, { eyelets: false }), k.body(k.disc(9.6, 8.6, 4.7)), k.bow(6, 4.8, 0.52, -22)],
  people: k => [k.rose(k.union(k.path('M11.6 19.6 C12 15.8 14 13.6 16.6 13.6 C19.4 13.6 21 16 21 19.6 Z'), k.disc(15.8, 8.4, 3.4)), { plate: 'A' }), k.body(k.path('M1.6 21 C1.6 16.8 4.6 14.2 8.4 14.2 C12.2 14.2 15.2 16.8 15.2 21 Z')), k.pearls('M5.2 16.4 Q8.4 19.4 11.6 16.4', 0.7), k.body(k.disc(8.4, 8.8, 4)), k.bow(5, 5.2, 0.54, -22)],
  shield: k => k.body(k.grow(k.path(P.shield), 0.95)),
  shieldBow: k => k.bow(18.4, 4.6, 0.55, 18),
  pin: k => k.body(k.path(P.pin)),
  mark: k => [k.lace('M7.2 3.4 H16.8', 0.66, { eyelets: false }), k.body(k.path(P.bookmark))],
  monitor: k => [k.gold(k.tube('M12 16 V20.4', 2.1), { plate: 'A' }), k.body(k.rr(2, 3.4, 22, 16.6, 2.4)), k.cream(k.rr(4, 5.4, 20, 14.6, 1.1), { ow: 0.5 }), k.rose(k.pill(7.4, 19.6, 16.6, 22), { plate: 'K' })],
  smart: (k, x0 = 6, x1 = 18) => [k.body(k.rr(x0, 2.5, x1, 21.5, 2.8)), k.cream(k.rr(x0 + 1.7, 5.2, x1 - 1.7, 17.4, 1.1), { ow: 0.5 }), k.fill(k.pill((x0 + x1) / 2 - 1.6, 3.4, (x0 + x1) / 2 + 1.6, 4.3), 'c2'), k.pearl((x0 + x1) / 2, 19.5, 0.8, { plate: 'K' })],
  server: k => [k.body(k.union(k.rr(2.6, 2.4, 21.4, 10.4, 2.2), k.rr(2.6, 13.2, 21.4, 21.2, 2.2))), k.pearl(7, 6.4, 1), k.pearl(7, 17.2, 1), k.fill(k.tube('M11 6.4 H17.4 M11 17.2 H17.4', 1.3), 'c2')],
  db: k => [k.body(k.union(k.ellipse(12, 18.5, 8, 3), k.rect(4, 5.5, 20, 18.5))), k.rose(k.ellipse(12, 5.5, 8, 3), { plate: 'K' }), k.pearls('M4.6 12.3 A7.4 2.8 0 0 0 19.4 12.3', 0.88)],
  image: (k, x0 = 2, y0 = 3.4, x1 = 21.4, y1 = 19.4, sun = true) => {
    const m = k.rr(x0 + 2, y0 + 2, x1 - 2, y1 - 2, 1), h = y1 - 2
    return [k.body(k.rr(x0, y0, x1, y1, 2.3)), k.cream(m, { ow: 0.5 }), k.rose(k.inter(k.union(k.poly([[x0 + 0.6, h + 2], [x0 + 6.2, h - 5.6], [x0 + 11.6, h + 2]], 1.6), k.poly([[x0 + 7.6, h + 2], [x1 - 5.6, h - 3.6], [x1 + 1, h + 2]], 1.6)), k.inset(m, 0.2)), { plate: 'A', ow: 0.45 }), sun ? k.gold(k.disc(x1 - 5.6, y0 + 5, 1.7), { plate: 'A', ow: 0.4 }) : null]
  },
  video: k => [k.rose(k.poly([[15, 10.4], [21.6, 6.8], [21.6, 17.2], [15, 13.6]], 1), { plate: 'A' }), k.body(k.rr(2.4, 6, 15.8, 18, 2.4))],
  camera: k => [k.rose(k.pill(7.4, 4.4, 13.6, 9.4), { plate: 'K' }), k.body(k.rr(2.4, 7, 21.6, 20, 2.8)), k.gold(k.disc(12, 13.4, 4.7), { plate: 'A' }), k.rose(k.disc(12, 13.4, 3.1), { plate: 'A' }), k.pearl(18.4, 9.6, 0.85, { plate: 'K' })],
  mic: k => [k.gold(k.union(k.tube('M5.6 11 A6.4 6.4 0 0 0 18.4 11', 1.9), k.tube('M12 17.4 V20.6', 1.9)), { plate: 'A' }), k.rose(k.pill(8, 19.8, 16, 22.2), { plate: 'K' }), k.body(k.pill(8.8, 2.4, 15.2, 14.4), { detail: k.tube('M10.6 6.6 H13.4 M10.6 9 H13.4', 0.8) })],
  speaker: k => [k.body(k.poly([[2.2, 8], [7, 8], [12.2, 3.6], [12.2, 20.4], [7, 16], [2.2, 16]], 1.4)), k.ink('M7 8.8 V15.2', 0.85)],
  house: k => [k.body(k.rr(5.5, 9.5, 18.5, 21, [0, 0, 2.2, 2.2])), k.lace('M4.6 12.4 L12 6.5 L19.4 12.4', 0.8), k.rose(k.tube('M3.2 11.4 L12 4 L20.8 11.4', 2.8), { plate: 'K' })],
  box: k => { const b = k.poly([[12, 2.8], [20.6, 7.2], [20.6, 16.8], [12, 21.4], [3.4, 16.8], [3.4, 7.2]], 1.2); return [k.body(b), k.rose(k.inter(b, k.poly([[12, 2], [21.6, 7.2], [12, 12.2], [2.4, 7.2]], 0)), { plate: 'K', ow: 0.6 }), k.ink('M3.8 7.4 L12 11.8 L20.2 7.4 M12 11.8 V20.8', 0.9), k.bow(12, 7.1, 0.56, 0)] },
  cart: k => [k.body(k.union(k.poly([[5.1, 4.8], [20.7, 4.8], [18.3, 14.5], [7.3, 14.6]], 1.2), k.tube('M2.5 2.5 H3.7 A1 1 0 0 1 4.68 3.3 L6.9 14.3 A1 1 0 0 0 7.88 15 H17.3', 2.1))), k.pearl(8.5, 20, 2, { plate: 'A' }), k.pearl(17, 20, 2, { plate: 'A' })],
  ticket: k => k.body(k.cut(k.rr(2.4, 5.6, 21.6, 18.4, 2.2), k.disc(2.4, 12, 2.1), k.disc(21.6, 12, 2.1))),
  receipt: k => k.cream(k.poly(parsePath('M6 2.2 H18 A2 2 0 0 1 20 4.2 V21.8 L17.3 19.8 L14.7 21.8 L12 19.8 L9.3 21.8 L6.7 19.8 L4 21.8 V4.2 A2 2 0 0 1 6 2.2 Z')[0].pts, 0.6)),
  zap: k => k.body(k.poly([[13.9, 1.4], [3.6, 14.6], [10.5, 14.6], [9.9, 22.6], [20.4, 9.4], [13.6, 9.4]], 1)),
  cloud: (k, s = 1, dx = 0, dy = 0, mat = 'body') => { const X = x => 12 + (x - 12) * s + dx, Y = y => 13 + (y - 13) * s + dy; return k[mat](k.union(k.disc(X(8.2), Y(14.2), 4 * s), k.disc(X(13), Y(11.6), 5.3 * s), k.disc(X(17.4), Y(14.6), 3.6 * s), k.pill(X(3.6), Y(13.6), X(21), Y(19.6))), { plate: 'K' }) },
  pencil: k => { const R = p => rotP(p, 45); return [k.gold(k.poly(R([[12, 23.4], [9.4, 18.2], [14.6, 18.2]]), 0.4)), k.body(k.poly(R([[9.4, 3], [14.6, 3], [14.6, 18.6], [9.4, 18.6]]), 0.6)), k.satin(k.poly(R([[9.4, 0.8], [14.6, 0.8], [14.6, 4.6], [9.4, 4.6]]), 1), { plate: 'A' })] },
  filter: k => [k.lace('M5.2 3.5 H18.8', 0.78), k.body(k.path('M4.64 4.3 L19.36 4.3 A1 1 0 0 1 20.13 5.94 L14.35 12.58 A1.5 1.5 0 0 0 14 13.54 L14 18.69 A0.5 0.5 0 0 1 13.72 19.14 L10.72 20.64 A0.5 0.5 0 0 1 10 20.19 L10 13.54 A1.5 1.5 0 0 0 9.65 12.58 L3.87 5.94 A1 1 0 0 1 4.64 4.3 Z'))],
  search: k => [k.rose(k.seg(15.2, 15.2, 20, 20, 3.1), { plate: 'A' }), k.gold(k.ring(10.2, 10.2, 6.3, 2.3), { plate: 'K' }), k.body(k.disc(10.2, 10.2, 5.25), { plate: 'K', ow: 0 })],
  trash: k => [k.gold(k.tube('M9.6 5.6 V4.6 A1.1 1.1 0 0 1 10.7 3.5 H13.3 A1.1 1.1 0 0 1 14.4 4.6 V5.6', 1.5), { plate: 'A' }), k.body(k.path('M5.4 7.6 H18.6 L17.5 19.2 A2 2 0 0 1 15.5 21 H8.5 A2 2 0 0 1 6.5 19.2 Z')), k.lace('M5.8 8.6 H18.2', 0.72), k.rose(k.pill(3.4, 5.4, 20.6, 8.4), { plate: 'A' })],
  copy: k => [k.rose(k.rr(2.8, 2.8, 15.4, 15.4, 2.4), { plate: 'A' }), k.cream(k.rr(8.2, 8.2, 21.2, 21.2, 2.4))],
  heart: k => k.body(k.heartShape(12, 12.6, 19)),
  star: k => k.body(k.star(12, 12.9, 10.6, 5, 1.1)),
  badge: k => k.body(k.path('M9.48 3.65 A2.75 2.75 0 0 1 14.52 3.65 A1.25 1.25 0 0 0 16.12 4.31 A2.75 2.75 0 0 1 19.69 7.88 A1.25 1.25 0 0 0 20.35 9.48 A2.75 2.75 0 0 1 20.35 14.52 A1.25 1.25 0 0 0 19.69 16.12 A2.75 2.75 0 0 1 16.12 19.69 A1.25 1.25 0 0 0 14.52 20.35 A2.75 2.75 0 0 1 9.48 20.35 A1.25 1.25 0 0 0 7.88 19.69 A2.75 2.75 0 0 1 4.31 16.12 A1.25 1.25 0 0 0 3.65 14.52 A2.75 2.75 0 0 1 3.65 9.48 A1.25 1.25 0 0 0 4.31 7.88 A2.75 2.75 0 0 1 7.88 4.31 A1.25 1.25 0 0 0 9.48 3.65 Z')),
  button: k => [k.lace(k.circlePts(12, 12, 8.55), 1, { closed: true, step: 2.6, band: 0.6, eyelets: false }), k.body(k.disc(12, 12, 8.4))],
  frame: k => k.cream(k.rr(3, 3.6, 21, 20.4, 2.6)),
  pane: (k, x0, y0, x1, y1) => k.body(k.inter(k.rr(3, 3.6, 21, 20.4, 2.6), k.rect(x0, y0, x1, y1))),
}
const bubbleBow = k => k.bow(18.6, 4.6, 0.55, 18)
const rows = (k, d, w = 1.2) => k.fill(k.tube(d, w), 'c2')
const file = (...m) => (i, k) => [base.file(k), m.map(f => f(k)), base.fileBow(k)]
const fileM = (g, r = 2.9, w = 2.2) => file(k => mark(k, g, 12, 14.6, r, w))
const folder = (...m) => (i, k) => [base.folder(k), m.map(f => f(k))]
const folderM = (g, r = 2.9, w = 2.3) => folder(k => mark(k, g, 12, 14.9, r, w))
const cal = (...m) => (i, k) => base.cal(k, ...m.map(f => f(k)))
const sq = (...m) => (i, k) => [base.sq(k), m.map(f => f(k)), bubbleBow(k)]
const ro = (...m) => (i, k) => [base.ro(k), m.map(f => f(k)), bubbleBow(k)]
const sqM = (g, r = 2.9, w = 2.3) => sq(k => mark(k, g, 12, 10.6, r, w))
const roM = (g, r = 2.9, w = 2.3) => ro(k => mark(k, g, 12.4, 11.4, r, w))
const off = (f, a, b) => (i, k) => [f(k), slash(k, a, b)]
const plus = (f, g, cx, cy, R) => (i, k) => [f(k), badge(k, g, cx, cy, R)]
const quote = (k, x, y, s = 1) => k.satin(k.union([0, 4.6 * s].map(dx => k.union(k.disc(x + dx, y + 1.1 * s, 1.5 * s), k.tube(`M${x + dx - 0.9 * s} ${y + 0.8 * s} C${x + dx - 0.9 * s} ${y - 0.8 * s} ${x + dx - 0.2 * s} ${y - 1.4 * s} ${x + dx + 0.8 * s} ${y - 1.8 * s}`, 1.1 * s)))), { plate: 'A' })
const shackle = k => k.gold(k.tube('M7.8 11 V8 A4.2 4.2 0 0 1 16.2 8 V11', 2.4), { plate: 'A' })

const battery = (k, n) => [k.gold(k.rr(18.6, 10, 22.2, 14, 1), { plate: 'A' }), k.body(k.rr(2, 6.4, 19.6, 17.6, 2.4)), k.cream(k.rr(4, 8.4, 17.6, 15.6, 1.1), { ow: 0.45 }), k.satin(k.union(Array.from({ length: n }, (_, j) => k.rr(5.3 + j * 3.9, 9.8, 8.5 + j * 3.9, 14.2, 0.8))), { plate: 'A', ow: 0.4 })]

export const FAMILY = {
  // ---- messages
  'message-square-plus': sqM('plus'), 'message-square-x': sqM('x'), 'message-square-warning': sqM('alert', 3.2, 2.4), 'message-square-code': sqM('code', 3.4, 2),
  'message-square-dot': (i, k) => [base.sq(k), rows(k, 'M7 8.4 H13.4 M7 12.4 H15', 1.3), k.satin(k.disc(19.4, 5.2, 3.2), { plate: 'S' })],
  'message-square-heart': sq(k => k.heart(12, 10.8, 7.6, 0, { plate: 'S' })), 'message-square-quote': sq(k => quote(k, 9.4, 10.6, 1.15)),
  'message-square-more': sq(k => k.pearls([[7.6, 10.6], [12, 10.6], [16.4, 10.6]], 1.25, { plate: 'A', step: 4.4 })),
  'message-circle-plus': roM('plus'), 'message-circle-question': roM('question', 3.4, 2.1), 'message-circle-x': roM('x'), 'message-circle-warning': roM('alert', 3.4, 2.4), 'message-circle-reply': roM('left', 3.4, 2.2),
  'message-circle-heart': ro(k => k.heart(12.4, 11.8, 8.4, 0, { plate: 'S' })), 'message-circle-off': off(k => base.ro(k)),
  'messages-square': (i, k) => [k.rose(k.path('M22 21.5 V9.6 A2 2 0 0 0 20 7.6 H11 A2 2 0 0 0 9 9.6 V16.4 A2 2 0 0 0 11 18.4 H18.6 Z'), { plate: 'A' }), k.body(k.path('M2 16.8 V4.6 A2 2 0 0 1 4 2.6 H14 A2 2 0 0 1 16 4.6 V11.6 A2 2 0 0 1 14 13.6 H5.4 Z')), rows(k, 'M5.6 6.6 H12.2 M5.6 9.8 H9.8', 1.3), k.bow(14, 3.4, 0.5, 18)],
  'bot-message-square': (i, k) => [k.gold(k.union(k.tube('M12 4 V7', 1.5), k.disc(12, 3.2, 1.5)), { plate: 'A' }), k.body(k.path('M3 22 V8 A2 2 0 0 1 5 6 H19 A2 2 0 0 1 21 8 V16.6 A2 2 0 0 1 19 18.6 H6.5 Z')), k.cream(k.rr(5.6, 8.6, 18.4, 15.8, 2.2), { ow: 0.45 }), k.satin(k.union(k.disc(9.2, 12.2, 1.35), k.disc(14.8, 12.2, 1.35)), { plate: 'A', ow: 0.4 }), k.bow(18.8, 6.4, 0.5, 18)],
  // ---- mail
  'mail-plus': plus(base.mail, 'plus'), 'mail-x': plus(base.mail, 'x'), 'mail-warning': plus(base.mail, 'alert'),
  'mail-search': (i, k) => [base.mail(k), lens(k, 16.4, 16.4, 3.4)],
  mails: (i, k) => [k.rose(k.rr(5.4, 3.4, 22, 15.4, 2.2), { plate: 'A' }), k.cream(k.rr(2, 7.4, 18.6, 20.4, 2.2)), k.lace('M3.2 8.8 L10.3 14.4 L17.4 8.8', 0.66), k.body(k.poly([[2.4, 7.9], [18.2, 7.9], [10.3, 14.2]], 1.2)), k.heart(10.3, 13.8, 4.8, 0)],
  // ---- bells
  'bell-plus': plus(base.bell, 'plus', 18.2, 17.6), 'bell-minus': plus(base.bell, 'minus', 18.2, 17.6), 'bell-dot': (i, k) => [base.bell(k), k.satin(k.disc(18, 6.6, 3.2), { plate: 'S' })], 'bell-off': off(base.bell),
  // ---- phones
  'phone-plus': (i, k) => [base.phone(k), mark(k, 'plus', 17.6, 6.6, 3, 2.2)], 'phone-forwarded': (i, k) => [base.phone(k), mark(k, 'right', 17, 6.4, 3.6, 2.1)], 'phone-off': off(base.phone),
  'megaphone-off': off(k => [k.gold(k.tube('M8 14.8 V18.6 A2 2 0 0 0 12 18.6 V15.8', 1.9), { plate: 'A' }), k.rose(k.rr(2.6, 8, 8, 15.2, 1.8), { plate: 'K' }), k.body(k.poly([[6.6, 8], [19.4, 3], [19.4, 19.4], [6.6, 15.2]], 1.2)), k.rose(k.pill(18, 2.4, 21.4, 20), { plate: 'K' })]),
  'smartphone-message': (i, k) => [base.smart(k, 3, 14.6), k.satin(k.path('M10.4 14.4 V6.6 A1.8 1.8 0 0 1 12.2 4.8 H20 A1.8 1.8 0 0 1 21.8 6.6 V10.4 A1.8 1.8 0 0 1 20 12.2 H13 Z'), { plate: 'S' }), k.fill(k.union([13.4, 16.1, 18.8].map(x => k.disc(x, 8.5, 0.8))), 'edge', { plate: 'S' })],
  'smartphone-charging': (i, k) => [base.smart(k), k.satin(k.poly([[13, 6.6], [8.8, 12.2], [11.6, 12.2], [11, 16.2], [15.2, 10.4], [12.6, 10.4]], 0.4), { plate: 'S' })],
  'smartphone-lock': (i, k) => [base.smart(k, 4.4, 16.4), miniLock(k, 17.2, 16.2, 1.15)],
  // ---- people
  'users-plus': plus(base.people, 'plus', 18.8, 17.4, 4.1), 'users-x': plus(base.people, 'x', 18.8, 17.4, 4.1),
  'user-check': plus(base.person, 'check', 18.2, 16.8, 4.3), 'user-minus': plus(base.person, 'minus', 18.2, 16.8, 4.3), 'user-x': plus(base.person, 'x', 18.2, 16.8, 4.3),
  'user-lock': (i, k) => [base.person(k), miniLock(k, 18.2, 16.2, 1.12)], 'user-star': (i, k) => [base.person(k), miniStar(k, 18, 16.6, 5)], 'user-clock': (i, k) => [base.person(k), miniClock(k, 18, 16.8, 4.6)], 'user-heart': (i, k) => [base.person(k), k.heart(18, 17, 8, 0, { plate: 'S', ow: 0.6 })],
  'user-key': (i, k) => [base.person(k), miniKey(k, 15.6, 16.4, 1.05)],
  'user-round-check': plus(base.roundPerson, 'check', 18.4, 17, 4.2), 'user-round-plus': plus(base.roundPerson, 'plus', 18.4, 17, 4.2),
  'users-round': (i, k) => [k.rose(k.union(k.path('M12.4 20 C12.8 16 15 14 17.6 14 C20.4 14 22 16.2 22 20 Z'), k.disc(16.8, 8.6, 3.6)), { plate: 'A' }), k.body(k.path('M1.8 21 C1.8 16.8 5 14.6 9 14.6 C13 14.6 16.2 16.8 16.2 21 Z')), k.lace('M6 15.6 Q9 18 12 15.6', 0.66, { eyelets: false }), k.body(k.disc(9, 8.8, 4.5)), k.bow(5.6, 5, 0.52, -22)],
  contact: (i, k) => [k.gold(k.union([6.5, 12, 17.5].map(y => k.pill(18.4, y - 1.1, 22, y + 1.1))), { plate: 'A' }), k.body(k.rr(3, 2.5, 19.6, 21.5, 2.6)), k.cream(k.disc(11.3, 11.4, 6), { ow: 0.5 }), k.rose(k.union(k.disc(11.3, 9.8, 2.2), k.inter(k.ellipse(11.3, 16.4, 4.2, 3.6), k.disc(11.3, 11.4, 5.4))), { plate: 'A', ow: 0.45 }), k.bow(5, 4.4, 0.5, -18)],
  'contact-round': (i, k) => [k.gold(k.union(k.pill(6.4, 1.8, 8.6, 6), k.pill(15.4, 1.8, 17.6, 6)), { plate: 'A' }), k.body(k.rr(3, 3.8, 21, 21.4, 2.6)), k.cream(k.disc(12, 12.8, 6.2), { ow: 0.5 }), k.rose(k.union(k.disc(12, 11.2, 2.4), k.inter(k.ellipse(12, 18, 4.4, 3.8), k.disc(12, 12.8, 5.6))), { plate: 'A', ow: 0.45 })],
  // ---- calendars and clocks
  'calendar-x': cal(k => mark(k, 'x', 12, 15.3, 3)), 'calendar-minus': cal(k => mark(k, 'minus', 12, 15.3, 3)), 'calendar-heart': cal(k => k.heart(12, 15.6, 7.6, 0, { plate: 'S' })),
  'calendar-off': (i, k) => [base.cal(k, base.days(k)), slash(k)], 'calendar-search': (i, k) => [base.cal(k, base.days(k)), lens(k, 16.2, 16.2, 3.6)], 'calendar-clock': (i, k) => [base.cal(k, base.days(k)), miniClock(k, 17.6, 17.4, 4.6)], 'calendar-cog': (i, k) => [base.cal(k, base.days(k)), cog(k, 17.4, 17.2, 3.7)],
  'calendar-span': cal(k => k.fill(k.union(k.disc(7.6, 13.4, 0.95), k.disc(16.4, 17.4, 0.95)), 'c2'), k => k.satin(k.union(k.pill(10.4, 12.2, 18, 14.6), k.pill(6, 16.2, 13.6, 18.6)), { plate: 'S', ow: 0.45 })),
  'calendar-fold': (i, k) => { const p = k.poly([[3, 5], [21, 5], [21, 15.4], [15.4, 21], [3, 21]], 2); return [k.cream(p), k.body(k.inter(p, k.rect(2, 4, 22, 9.6))), k.fill(k.union([[7.6, 13.2], [12, 13.2], [16.4, 13.2], [7.6, 17.2]].map(([x, y]) => k.disc(x, y, 0.95))), 'c2'), k.rose(k.poly([[15.2, 15.2], [20.8, 15.2], [15.2, 20.8]], 0.6), { plate: 'A' }), k.gold(k.union(k.pill(7, 2.6, 9.2, 7.2), k.pill(14.8, 2.6, 17, 7.2)), { plate: 'A' })] },
  'calendar-dates': cal(k => k.satin(k.union(k.tube('M7.4 13.2 L8.8 12.2 V18.4', 1.8), k.tube('M12.8 13.4 C13 11.7 16.8 11.7 16.6 13.8 C16.5 15.2 13.4 16.8 12.8 18.4 H16.9', 1.8)), { plate: 'S', ow: 0.45 })),
  'clock-alert': plus(base.clock, 'alert', 18.4, 17.8, 4.2), 'clock-check': plus(base.clock, 'check', 18.4, 17.8, 4.2), 'clock-plus': plus(base.clock, 'plus', 18.4, 17.8, 4.2),
  'alarm-clock-off': off(base.alarm), 'alarm-clock-check': (i, k) => [base.alarm(k, false), mark(k, 'check', 12, 12.9, 2.6, 2)], 'alarm-clock-plus': (i, k) => [base.alarm(k, false), mark(k, 'plus', 12, 12.8, 2.5, 2)],
  'timer-off': off(base.timer), 'timer-reset': (i, k) => [k.gold(k.rr(9.8, 2.2, 14.2, 4.2, 1), { plate: 'A' }), k.cream(k.disc(12.4, 13.4, 5.8)), k.body(k.union(k.tube('M4.9 9.4 A8.2 8.2 0 1 1 5.2 17.6', 2.6), k.tube('M4.4 5.4 V9.9 H8.8', 2.4))), k.satin(k.tube('M12.4 13.4 L14.8 11', 1.7), { plate: 'A' }), k.pearl(12.4, 13.4, 1, { plate: 'A' })],
  // ---- files
  'file-pen': (i, k) => [base.file(k), rows(k, 'M8.4 11.6 H13 M8.4 14.6 H11.2'), miniPen(k, 11.6, 19.2, 11, 3.6), base.fileBow(k)],
  'file-clock': (i, k) => [base.file(k), rows(k, 'M8.4 11.4 H14.4'), miniClock(k, 16.6, 17.4, 4.6), base.fileBow(k)], 'file-cog': (i, k) => [base.file(k), rows(k, 'M8.4 11.4 H14.4'), cog(k, 16.4, 17, 3.7), base.fileBow(k)],
  'file-warning': fileM('alert', 3, 2.3), 'file-question': fileM('question', 3, 2), 'file-terminal': fileM('terminal', 3, 2), 'file-json': file(k => k.satin(k.tube('M10.2 10.8 C8.4 10.8 9.6 14.2 7.8 14.6 C9.6 15 8.4 18.4 10.2 18.4 M13.8 10.8 C15.6 10.8 14.4 14.2 16.2 14.6 C14.4 15 15.6 18.4 13.8 18.4', 1.7), { plate: 'A', ow: 0.45 })),
  'file-chart': file(k => k.satin(k.union(k.pill(7.6, 14.6, 9.8, 18.8), k.pill(10.9, 11, 13.1, 18.8), k.pill(14.2, 13, 16.4, 18.8)), { plate: 'A', ow: 0.45 })),
  'file-diff': file(k => mark(k, 'plus', 12, 12.6, 2.3, 1.9), k => mark(k, 'minus', 12, 18, 2.3, 1.9)),
  'file-heart': file(k => k.heart(12, 14.8, 7.4, 0, { plate: 'S' })), 'file-key': file(k => miniKey(k, 10.2, 14.6, 1)), 'file-badge': (i, k) => [base.file(k), rows(k, 'M8.4 11.4 H14.4 M8.4 14.4 H11'), k.satin(k.poly([[14.4, 17], [18.8, 17], [18.8, 23], [16.6, 21.4], [14.4, 23]], 0.3), { plate: 'S' }), k.gold(k.disc(16.6, 16.4, 3.7), { plate: 'S' }), k.fill(k.heartShape(16.6, 16.5, 3.2), 'edge', { plate: 'S' }), base.fileBow(k)],
  'file-input': file(k => mark(k, 'right', 9.6, 14.6, 4.2, 2.2)), 'file-output': (i, k) => [base.file(k), mark(k, 'right', 16.6, 14.6, 4.2, 2.3), base.fileBow(k)], 'file-symlink': (i, k) => [base.file(k), k.satin(k.tube('M8.4 18.4 V16.4 A2 2 0 0 1 10.4 14.4 H15.6 M12.9 11.7 L15.6 14.4 L12.9 17.1', 2.1), { plate: 'S' }), base.fileBow(k)],
  'file-box': file(k => k.rose(k.poly([[12, 10.6], [16, 12.6], [16, 17], [12, 19.2], [8, 17], [8, 12.6]], 0.6), { plate: 'A' }), k => k.ink('M8.4 12.9 L12 14.7 L15.6 12.9 M12 14.7 V18.7', 0.75)),
  'file-user': file(k => k.rose(k.union(k.path('M7.8 19 C7.8 16.4 9.6 15 12 15 C14.4 15 16.2 16.4 16.2 19 Z'), k.disc(12, 12.2, 2.2)), { plate: 'A' })),
  'file-scan': (i, k) => [base.file(k), k.satin(k.tube('M8 13 V11.6 H9.6 M14.4 11.6 H16 V13 M16 16.6 V18 H14.4 M9.6 18 H8 V16.6', 1.5), { plate: 'A', ow: 0.4 }), rows(k, 'M9.6 14.8 H14.4'), base.fileBow(k)],
  'file-signature': (i, k) => [base.file(k), k.ink('M7.6 18 C8.8 14.4 10.4 14 10 16.4 C9.8 18 10.8 18.2 11.8 17.2', 1), miniPen(k, 12.8, 17.6, 11, 3.4), base.fileBow(k)],
  'notebook-pen': (i, k) => [k.body(k.rr(5, 2.6, 19.4, 21.4, 2.4)), k.cream(k.rr(8, 5, 17, 10, 1), { ow: 0.45 }), k.gold(k.union([6.6, 12, 17.4].map(y => k.pill(2.4, y - 1, 7.2, y + 1))), { plate: 'A' }), miniPen(k, 11.6, 19.4, 12, 3.7)],
  // ---- folders
  'folder-x': folderM('x'), 'folder-check': folderM('check', 3.3), 'folder-up': folderM('up'), 'folder-down': folderM('down'), 'folder-code': folderM('code', 3.4, 2), 'folder-sync': folderM('sync', 3, 1.8),
  'folder-input': (i, k) => [base.folder(k), mark(k, 'right', 11, 14.9, 4, 2.3)], 'folder-output': (i, k) => [base.folder(k), mark(k, 'right', 16.8, 14.9, 4.4, 2.4)],
  'folder-lock': folder(k => miniLock(k, 12, 13.8, 1)), 'folder-key': folder(k => miniKey(k, 10, 14.6, 1.05)), 'folder-cog': folder(k => cog(k, 12, 14.9, 3.1)), 'folder-heart': folder(k => k.heart(12, 15, 8, 0, { plate: 'S' })), 'folder-pen': folder(k => miniPen(k, 9.6, 18.8, 11, 3.5)),
  'folder-closed': folder(k => k.ink('M3.4 12.6 H20.6', 0.85), k => k.gold(k.rr(10.4, 11.2, 13.6, 14.6, 0.9), { plate: 'A' })), 'folder-kanban': folder(k => k.satin(k.union(k.pill(6.7, 11.8, 9.1, 18), k.pill(10.8, 11.8, 13.2, 15.6), k.pill(14.9, 11.8, 17.3, 17)), { plate: 'A', ow: 0.45 })),
  'folder-git': folder(k => k.satin(k.tube('M4.6 15 H19.4', 1.7), { plate: 'A', ow: 0.45 }), k => k.pearl(12, 15, 2.5, { plate: 'A' })), 'folder-archive': folder(k => k.gold(k.union(k.tube('M12 10.4 V15', 1.4), k.rr(10.4, 14.4, 13.6, 18.4, 1.1)), { plate: 'A' })),
  'folder-tree': (i, k) => [k.gold(k.tube('M4 3 V16.6 A1.8 1.8 0 0 0 5.8 18.4 H11 M4 7.4 H11', 1.7), { plate: 'A' }), [2.8, 13.4].map(y => [k.rose(k.rr(10.6, y, 15.6, y + 4, 1.1), { plate: 'K' }), k.body(k.rr(10.6, y + 1.7, 21.8, y + 8.4, 1.5)), k.heart(16.2, y + 5.2, 3.2, 0)])],
  folders: (i, k) => [k.rose(k.union(k.rr(6.6, 5, 22, 16.4, 2), k.rr(6.6, 3, 13, 7.6, 1.6)), { plate: 'A' }), k.rose(k.union(k.rr(2, 9, 18, 21, 2), k.rr(2, 7.4, 8.6, 11.4, 1.6)), { plate: 'K' }), k.body(k.rr(2, 11.6, 18, 21.2, 2)), k.heart(10, 16.4, 4.2, 0)],
  // ---- clipboard, bookmark, package, commerce
  'clipboard-x': (i, k) => [base.clip(k), mark(k, 'x', 12, 13.6, 2.8), base.clipBow(k)], 'clipboard-plus': (i, k) => [base.clip(k), mark(k, 'plus', 12, 13.6, 2.9), base.clipBow(k)], 'clipboard-pen': (i, k) => [base.clip(k), rows(k, 'M9 11 H13.4 M9 14 H11'), miniPen(k, 11.4, 18.6, 11.4, 3.5), base.clipBow(k)],
  'bookmark-check': (i, k) => [base.mark(k), mark(k, 'check', 12, 9.8, 3)], 'package-check': plus(base.box, 'check', 18, 17.6), 'package-plus': plus(base.box, 'plus', 18, 17.6), 'package-x': plus(base.box, 'x', 18, 17.6), 'package-search': (i, k) => [base.box(k), lens(k, 16.2, 16, 3.5)],
  'shopping-cart-x': (i, k) => [base.cart(k), mark(k, 'x', 12.8, 9.7, 2.3, 2)], 'ticket-percent': (i, k) => [base.ticket(k), mark(k, 'percent', 12, 12, 3, 2.1)], 'ticket-check': (i, k) => [base.ticket(k), mark(k, 'check', 12, 12, 3.4)],
  'receipt-text': (i, k) => [base.receipt(k), rows(k, 'M8 7 H16 M8 10.6 H16 M8 14.2 H12'), k.heart(15.2, 14.4, 3.4, 0)], 'circle-dollar-sign': (i, k) => [k.gold(k.disc(12, 12, 9.4)), k.cream(k.disc(12, 12, 7.2), { ow: 0.45 }), k.satin(glyph(k, 'dollar', 12, 12, 3.5, 1.9), { plate: 'A' })],
  'badge-dollar-sign': (i, k) => [base.badge(k), k.satin(glyph(k, 'dollar', 12, 12, 3.6, 2), { plate: 'A' })], 'badge-alert': (i, k) => [base.badge(k), mark(k, 'alert', 12, 12, 3.9, 2.7)], 'badge-info': (i, k) => [base.badge(k), mark(k, 'info', 12, 12, 3.9, 2.6)], 'badge-x': (i, k) => [base.badge(k), mark(k, 'x', 12, 12, 3.8, 2.6)], 'badge-plus': (i, k) => [base.badge(k), mark(k, 'plus', 12, 12, 4, 2.6)], 'badge-minus': (i, k) => [base.badge(k), mark(k, 'minus', 12, 12, 4, 2.7)], 'badge-help': (i, k) => [base.badge(k), mark(k, 'question', 12, 11.8, 4, 2.3)],
  // ---- shields and locks
  'shield-x': (i, k) => [base.shield(k), mark(k, 'x', 12, 11.6, 3.2), base.shieldBow(k)], 'shield-plus': (i, k) => [base.shield(k), mark(k, 'plus', 12, 11.6, 3.6), base.shieldBow(k)], 'shield-question': (i, k) => [base.shield(k), mark(k, 'question', 12, 11.4, 3.7, 2.2), base.shieldBow(k)],
  'shield-ban': (i, k) => [base.shield(k), k.satin(k.union(k.ring(12, 11.8, 3.9, 2), k.seg(9.3, 9.1, 14.7, 14.5, 2)), { plate: 'S' }), base.shieldBow(k)], 'shield-ellipsis': (i, k) => [base.shield(k), k.pearls([[8, 11.8], [12, 11.8], [16, 11.8]], 1.3, { plate: 'S', step: 4 }), base.shieldBow(k)],
  'shield-half': (i, k) => { const s = k.grow(k.path(P.shield), 0.95); return [k.cream(s), k.body(k.inter(s, k.rect(0, 0, 12, 24))), base.shieldBow(k)] }, 'shield-off': off(base.shield, 2.8, 21.2),
  'cloud-lock': (i, k) => [base.cloud(k, 0.98, -0.2, -3.2), miniLock(k, 12, 15.6, 1.25)], 'cloud-check': (i, k) => [base.cloud(k), mark(k, 'check', 12, 14.2, 3)], 'cloud-alert': (i, k) => [base.cloud(k), mark(k, 'alert', 12.4, 13.6, 3.2, 2.3)], 'cloud-cog': (i, k) => [base.cloud(k, 0.98, -0.2, -2.4), cog(k, 13, 16.6, 4)], 'cloud-off': off(k => base.cloud(k)),
  'globe-lock': (i, k) => [k.body(k.disc(11, 11.4, 9), { detail: k.tube('M11 2.8 C6.6 7.2 6.6 15.6 11 20 M11 2.8 C15.4 7.2 15.4 15.6 11 20 M11 2.8 V20', 0.85) }), k.pearls('M2.8 11.4 H19.2', 0.72), miniLock(k, 17.6, 16, 1.2)],
  'lock-keyhole': (i, k) => [shackle(k), k.body(k.rr(4.4, 10.2, 19.6, 21.2, 3)), k.ink(k.union(k.disc(12, 14.6, 1.5), k.tube('M12 14.8 V17.6', 1.5)), 0), k.bow(7.8, 6.2, 0.55, -20, { plate: 'A' })],
  'door-lock': (i, k) => [k.rose(k.rr(2.4, 2.4, 15.2, 21.6, 1.8), { plate: 'K' }), k.body(k.rr(4.2, 4.2, 13.4, 21.6, [1.2, 1.2, 0, 0])), k.pearl(11.4, 12.8, 0.95, { plate: 'A' }), miniLock(k, 17.4, 14.8, 1.25)],
  // ---- pins
  'map-pin-check': (i, k) => [base.pin(k), mark(k, 'check', 12, 10, 3.1)], 'map-pin-plus': (i, k) => [base.pin(k), mark(k, 'plus', 12, 10, 3.2)], 'map-pin-off': off(k => [base.pin(k), k.cream(k.disc(12, 10, 2.9), { ow: 0.5 })]),
  'map-pin-house': (i, k) => [base.pin(k), k.cream(k.union(k.rr(9, 9.4, 15, 13.6, 0.8), k.poly([[12, 5.4], [16.6, 10], [7.4, 10]], 0.5)), { ow: 0.5, plate: 'A' }), k.heart(12, 11, 2.8, 0, { plate: 'A' })],
  'map-pinned': (i, k) => [k.cream(k.poly([[2.6, 13], [9, 11.4], [15, 13], [21.4, 11.4], [21.4, 20], [15, 21.6], [9, 20], [2.6, 21.6]], 0.9)), k.ink('M9 12 V19.6 M15 13.4 V21', 0.8), k.body(k.path('M17.5 7.6 C17.5 11.2 14.4 14.6 12 17.2 C9.6 14.6 6.5 11.2 6.5 7.6 A5.5 5.5 0 0 1 17.5 7.6 Z'), { plate: 'A' }), k.heart(12, 7.7, 4.6, 0, { plate: 'A' })],
  // ---- devices and media
  'monitor-off': off(base.monitor), 'monitor-check': (i, k) => [base.monitor(k), mark(k, 'check', 12, 10, 2.8, 2.1)], 'monitor-play': (i, k) => [base.monitor(k), k.satin(k.poly([[9.6, 6.6], [15.4, 10], [9.6, 13.4]], 0.6), { plate: 'S' })],
  'screen-share': (i, k) => [base.monitor(k), mark(k, 'up', 12, 10, 2.5, 2)], 'screen-share-off': off(k => [base.monitor(k), mark(k, 'up', 12, 10, 2.5, 2)]),
  airplay: (i, k) => [k.body(k.rr(2, 3.4, 22, 17, 2.4)), k.cream(k.rr(4, 5.4, 20, 15, 1.1), { ow: 0.5 }), k.satin(k.poly([[12, 12.4], [18, 21.4], [6, 21.4]], 1), { plate: 'S' })],
  'server-off': off(base.server), 'server-cog': (i, k) => [base.server(k), cog(k, 17.2, 17.2, 3.9)], 'database-zap': (i, k) => [base.db(k), k.gold(k.poly([[18.6, 9.4], [13, 16.6], [16.6, 16.6], [15.6, 22.6], [22, 14.6], [18.2, 14.6]], 0.5), { plate: 'S' })], 'database-backup': (i, k) => [base.db(k), k.satin(k.disc(17.4, 17, 4.6), { plate: 'S' }), k.fill(k.tube('M15.2 15 V17 H17.2 M15.4 16.8 A2.4 2.4 0 1 1 16 19', 1.2), 'edge', { plate: 'S' })],
  'zap-off': (i, k) => [base.zap(k), slash(k, 3.4, 20.6, 2)], 'bluetooth-off': off(k => k.body(k.tube('M6.6 7.6 L17.4 16.4 L12 20.8 V3.2 L17.4 7.6 L6.6 16.4', 2.6))), 'bluetooth-connected': (i, k) => [k.body(k.tube('M6.8 7.6 L17.2 16.4 L12 20.8 V3.2 L17.2 7.6 L6.8 16.4', 2.6)), k.pearl(3.2, 12, 1.4, { plate: 'S' }), k.pearl(20.8, 12, 1.4, { plate: 'S' })],
  'keyboard-off': off(k => [k.body(k.rr(1.8, 5.4, 22.2, 18.6, 2.4)), k.cream(k.union([5.6, 9.8, 14.2, 18.4].map(x => k.rr(x - 1.2, 7.9, x + 1.2, 10.3, 0.6))), { ow: 0.4 }), k.cream(k.pill(7, 13.4, 17, 15.8), { ow: 0.4 })]), 'printer-check': (i, k) => [k.cream(k.rr(6.4, 2.4, 17.6, 9.6, 1), { plate: 'A' }), k.body(k.rr(2.2, 7.6, 21.8, 17.6, 2.4)), k.cream(k.rr(5.6, 12.4, 14.6, 21.8, 1), { plate: 'A' }), rows(k, 'M7.8 15.6 H12 M7.8 18.4 H10.6'), k.pearl(5.6, 10, 0.75), badge(k, 'check', 18, 17.8, 4.3)],
  'image-off': off(k => base.image(k, 2, 4, 22, 20)), 'image-down': plus(k => base.image(k), 'down', 18, 17.6), 'image-up': plus(k => base.image(k), 'up', 18, 17.6), 'image-minus': plus(k => base.image(k), 'minus', 18, 17.6), 'image-plus': plus(k => base.image(k), 'plus', 18, 17.6),
  'image-play': (i, k) => [base.image(k), k.satin(k.disc(18, 17.6, 4.4), { plate: 'S' }), k.fill(k.poly([[16.8, 15.4], [20.4, 17.6], [16.8, 19.8]], 0.3), 'edge', { plate: 'S' })], 'image-sparkles': (i, k) => [base.image(k, 2, 5, 21, 20.6, false), twinkle(k, 17.4, 6.6, 5.2), twinkle(k, 10.6, 9.4, 2.2)],
  'video-plus': (i, k) => [base.video(k), mark(k, 'plus', 9.1, 12, 3, 2.2)], 'video-off': off(base.video), 'camera-plus': (i, k) => [base.camera(k), badge(k, 'plus', 18.4, 18, 4)], 'camera-off': off(base.camera), 'switch-camera': (i, k) => [k.rose(k.pill(7.4, 4.4, 13.6, 9.4), { plate: 'K' }), k.body(k.rr(2.4, 7, 21.6, 20, 2.8)), k.satin(glyph(k, 'sync', 12, 13.6, 3.7, 1.8), { plate: 'A' })],
  'microphone-off': off(base.mic), 'music-off': off(k => [k.body(k.union(k.tube('M9.4 17.4 V6.4', 2.3), k.tube('M18.8 15.6 V4.4', 2.3))), k.body(k.poly([[8.3, 5.6], [19.9, 3], [19.9, 7.4], [8.3, 10]], 0.8)), k.rose(k.union(k.ellipse(7, 17.8, 3.4, 2.8, -15), k.ellipse(16.4, 16, 3.4, 2.8, -15)), { plate: 'A' })]),
  'eye-off': off(k => [k.ink('M6.6 7.9 L5.2 5.6 M12 5.8 V3 M17.4 7.9 L18.8 5.6', 1.4), k.cream(k.path('M2.2 12.6 C4.3 7.9 7.9 5.3 12 5.3 C16.1 5.3 19.7 7.9 21.8 12.6 C19.7 17.3 16.1 19.9 12 19.9 C7.9 19.9 4.3 17.3 2.2 12.6 Z')), k.rose(k.disc(12, 12.6, 4.4), { plate: 'A' }), k.ink(k.disc(12, 12.6, 2), 0, { plate: 'A' })], 3.2, 20.8),
  'bot-off': off(k => [k.gold(k.union(k.tube('M12 4 V8', 1.6), k.disc(12, 3.6, 1.6), k.pill(1.6, 12.2, 5, 16), k.pill(19, 12.2, 22.4, 16)), { plate: 'A' }), k.body(k.rr(3.6, 7, 20.4, 20.6, 3.2)), k.cream(k.rr(6, 10, 18, 16.2, 2), { ow: 0.45 }), k.satin(k.union(k.disc(9.4, 13.1, 1.3), k.disc(14.6, 13.1, 1.3)), { plate: 'A', ow: 0.4 })]),
  'bug-off': off(k => [k.gold(k.tube('M9 5.6 L7.4 3.2 M15 5.6 L16.6 3.2 M6.6 11 L3 9 M6 14.4 H2.4 M6.6 17.6 L3.6 20 M17.4 11 L21 9 M18 14.4 H21.6 M17.4 17.6 L20.4 20', 1.7), { plate: 'A' }), k.rose(k.disc(12, 7, 3.7), { plate: 'K' }), k.body(k.ellipse(12, 14.6, 6.4, 7)), k.ink('M12 8.4 V21', 0.85)]),
  'wifi-off': off(k => { const arc = r => { const c = Math.SQRT1_2 * r; return `M${12 - c} ${18.4 - c} A${r} ${r} 0 0 1 ${12 + c} ${18.4 - c}` }; return [k.body(k.tube(`${arc(4.9)} ${arc(9.1)} ${arc(13.3)}`, 2.5)), k.pearl(12, 18.6, 1.7, { plate: 'K' })] }),
  'pin-off': off(k => [k.gold(k.tube('M12 14 V21.4', 1.8), { plate: 'A' }), k.body(k.path('M8.2 3 H15.8 L15 9.2 C17.4 10.6 18.4 12.6 18.4 15 H5.6 C5.6 12.6 6.6 10.6 9 9.2 Z')), k.rose(k.pill(6.8, 2, 17.2, 4.8), { plate: 'K' })]),
  'pencil-off': off(base.pencil), 'flag-off': off(k => [k.gold(k.tube('M5 3 V21.4', 2.2), { plate: 'A' }), k.body(k.path('M5.6 4 C9 2.6 12 6 19.8 4 V14.4 C12 16.4 9 13 5.6 14.4 Z'))]), 'heart-off': off(base.heart), 'star-off': off(base.star),
  'umbrella-off': off(k => [k.gold(k.tube('M12 12 V18.6 A1.9 1.9 0 0 1 8.2 18.6', 1.8), { plate: 'A' }), k.lace('M3.2 12.8 H20.8', 0.78, { step: 1.85 }), k.body(k.path('M2.4 12.6 C2.4 7.2 6.6 3.4 12 3.4 C17.4 3.4 21.6 7.2 21.6 12.6 Z')), k.rose(k.inter(k.path('M2.4 12.6 C2.4 7.2 6.6 3.4 12 3.4 C17.4 3.4 21.6 7.2 21.6 12.6 Z'), k.ellipse(12, 12.6, 3.2, 9.4)), { plate: 'K', ow: 0.5 })]),
  'droplet-off': off(k => k.body(k.path('M12 2.5 C14.5 6 19 10 19 14.5 A7 7 0 0 1 5 14.5 C5 10 9.5 6 12 2.5 Z'))),
  'heart-plus': (i, k) => [base.heart(k), mark(k, 'plus', 12, 11.8, 3.4)], 'house-plus': (i, k) => [base.house(k), mark(k, 'plus', 12, 15.6, 2.9, 2.2)], 'house-wifi': (i, k) => [base.house(k), k.satin(k.tube('M8.2 14 A5.6 5.6 0 0 1 15.8 14 M10 16.4 A3 3 0 0 1 14 16.4', 1.6), { plate: 'A', ow: 0.45 }), k.pearl(12, 18.8, 0.95, { plate: 'A' })],
  'smile-plus': (i, k) => [k.body(k.disc(11.4, 12.4, 9)), k.ink(k.union(k.ellipse(8.4, 10.4, 0.95, 1.3), k.ellipse(14.2, 10.4, 0.95, 1.3), k.tube('M7.6 14.6 C9 17.2 13.6 17.2 15 14.6', 1.2)), 0), badge(k, 'plus', 18.4, 6, 4)],
  // ---- actions
  'filter-x': (i, k) => [base.filter(k), badge(k, 'x', 17.8, 17.4, 4.3)], 'search-x': (i, k) => [base.search(k), mark(k, 'x', 10.2, 10.2, 2.5, 2)], 'trash-x': (i, k) => [base.trash(k), mark(k, 'x', 12, 14.8, 2.5, 2)], 'trash-2': (i, k) => [base.trash(k), k.fill(k.tube('M9.2 12 L9.7 17.6 M12 12 V17.6 M14.8 12 L14.3 17.6', 1.2), 'c2')],
  'copy-check': (i, k) => [base.copy(k), mark(k, 'check', 14.7, 14.8, 3)], 'copy-plus': (i, k) => [base.copy(k), mark(k, 'plus', 14.7, 14.7, 3)], 'archive-restore': (i, k) => [k.body(k.rr(3.6, 7.4, 20.4, 21, 2.2)), k.rose(k.rr(2.2, 3, 21.8, 8.8, 1.8), { plate: 'K' }), mark(k, 'up', 12, 14.8, 3, 2.3)],
  'save-all': (i, k) => [k.rose(k.rr(6.6, 2.4, 21.8, 17.4, 2.2), { plate: 'A' }), k.body(k.poly([[2.2, 6.6], [14.6, 6.6], [18, 10], [18, 21.8], [2.2, 21.8]], 1.8)), k.gold(k.rr(6, 6.8, 13, 10.8, 0.8), { plate: 'A', ow: 0.45 }), k.cream(k.rr(5.4, 14, 14.8, 21.6, 0.9), { ow: 0.45 }), k.heart(10.1, 17.8, 3.8, 0)],
  'pen-line': (i, k) => [k.fill(k.tube('M12.6 20.8 H21', 1.8), 'c2'), base.pencil(k)],
  'book-heart': (i, k) => [k.cream(k.rr(4.6, 15.6, 19.4, 21.4, [0, 0, 1.4, 2.6])), k.body(k.union(k.rr(4.6, 2.6, 19.4, 16.6, [2.4, 1.4, 0, 0]), k.tube('M5.8 19 V5', 2.4))), k.ink('M7.4 18.8 H19', 0.8), k.heart(12.4, 9.8, 8.4, 0, { plate: 'A' })],
  'book-marked': (i, k) => [k.cream(k.rr(4.6, 15.6, 19.4, 21.4, [0, 0, 1.4, 2.6])), k.body(k.union(k.rr(4.6, 2.6, 19.4, 16.6, [2.4, 1.4, 0, 0]), k.tube('M5.8 19 V5', 2.4))), k.ink('M7.4 18.8 H19', 0.8), k.satin(k.poly([[10.4, 2.6], [16, 2.6], [16, 12.4], [13.2, 10.2], [10.4, 12.4]], 0.4), { plate: 'A' })],
  // ---- status, layout, code
  'octagon-alert': (i, k) => [k.body(k.poly(Array.from({ length: 8 }, (_, j) => [12 + 10.2 * Math.cos((22.5 + 45 * j) * D2R), 12 + 10.2 * Math.sin((22.5 + 45 * j) * D2R)]), 1.2)), mark(k, 'alert', 12, 12, 4, 2.7)], 'octagon-x': (i, k) => [k.body(k.poly(Array.from({ length: 8 }, (_, j) => [12 + 10.2 * Math.cos((22.5 + 45 * j) * D2R), 12 + 10.2 * Math.sin((22.5 + 45 * j) * D2R)]), 1.2)), mark(k, 'x', 12, 12, 4, 2.7)],
  'circle-check-big': (i, k) => [k.body(k.tube(k.circlePts(12, 12.4, 8.2, -20, 300), 2.7)), k.satin(k.tube('M8.2 11.6 L11.8 15.2 L21 5', 2.9), { plate: 'S' })],
  'circle-chevron-left': (i, k) => [base.button(k), mark(k, 'chevL', 11.6, 12, 4.4, 2.8)], 'circle-chevron-up': (i, k) => [base.button(k), k.satin(k.tube('M7.2 14.2 L12 9.4 L16.8 14.2', 2.8), { plate: 'S' })],
  'square-terminal': (i, k) => [k.body(k.rr(2.6, 3.4, 21.4, 20.6, 2.8)), k.cream(k.rr(4.6, 5.4, 19.4, 18.6, 1.2), { ow: 0.5 }), mark(k, 'terminal', 12, 12, 3.6, 2.2)], 'square-code': (i, k) => [k.body(k.rr(2.8, 2.8, 21.2, 21.2, 3)), mark(k, 'code', 12, 12, 4.6, 2.4)], 'square-play': (i, k) => [k.body(k.rr(2.8, 2.8, 21.2, 21.2, 3)), k.satin(k.poly([[8.8, 7], [17.4, 12], [8.8, 17]], 1), { plate: 'S' })],
  'panel-top': (i, k) => [base.frame(k), k.lace('M3.8 9.6 H20.2', 0.74, { eyelets: false }), base.pane(k, 0, 0, 24, 9.4)], 'panel-left': (i, k) => [base.frame(k), k.lace('M9.4 4.4 V19.6', 0.74, { eyelets: false }), base.pane(k, 0, 0, 9.4, 24)], 'panel-right-close': (i, k) => [base.frame(k), k.lace('M14.6 4.4 V19.6', 0.74, { eyelets: false }), base.pane(k, 14.6, 0, 24, 24), mark(k, 'chevR', 8.6, 12, 2.9, 2.2)],
  'columns-3': (i, k) => [base.frame(k), base.pane(k, 0, 0, 9, 24), k.rose(k.inter(k.rr(3, 3.6, 21, 20.4, 2.6), k.rect(15, 0, 24, 24)), { plate: 'A' })], rows: (i, k) => [base.frame(k), base.pane(k, 0, 0, 24, 12)],
  'thermometer-sun': (i, k) => [k.gold(k.tube('M15.6 4.4 V2.6 M19.8 5.6 L21 4.4 M20.6 9.6 H22.2 M19.8 13.4 L21 14.6', 1.6), { plate: 'S' }), k.gold(k.disc(15.8, 9.4, 3.6), { plate: 'S' }), k.body(k.union(k.pill(5.4, 2.6, 10.8, 16), k.disc(8.1, 17.4, 4.1))), k.satin(k.union(k.tube('M8.1 15.6 V8', 1.9), k.disc(8.1, 17.4, 2.5)), { plate: 'A' })],
  'thermometer-snowflake': (i, k) => [k.body(k.union(k.pill(13.2, 2.6, 18.6, 16), k.disc(15.9, 17.4, 4.1))), k.satin(k.union(k.tube('M15.9 15.6 V11', 1.9), k.disc(15.9, 17.4, 2.5)), { plate: 'A' }), k.rose(k.tube('M6.4 4.6 V14.2 M2.3 7 L10.5 11.8 M10.5 7 L2.3 11.8', 1.7), { plate: 'S', ow: 0.45 }), k.pearl(6.4, 9.4, 1.2, { plate: 'S' })],
  'git-pull-request-closed': (i, k) => [k.body(k.union(k.tube('M6 6 V18', 2.8), k.tube('M18 16 V11.6', 2.8))), mark(k, 'x', 18, 5.6, 2.9), k.pearl(6, 5.4, 2.6), k.pearl(6, 18.8, 2.6), k.heart(18, 19, 6.2, 0, { plate: 'A' })], 'git-pull-request-draft': (i, k) => [k.body(k.tube('M6 6 V18', 2.8)), k.gold(k.union(k.disc(18, 5.4, 1.5), k.disc(18, 11.2, 1.5)), { plate: 'S' }), k.pearl(6, 5.4, 2.6), k.pearl(6, 18.8, 2.6), k.heart(18, 19, 6.2, 0, { plate: 'A' })], 'git-branch-plus': (i, k) => [k.body(k.union(k.tube('M6 6 V18', 2.8), k.tube('M18 7.6 C18 13.4 11 12.6 6.6 17.2', 2.8))), k.pearl(6, 5.4, 2.6), k.pearl(6, 18.8, 2.6), k.heart(18, 6.2, 6.4, 0, { plate: 'A' }), mark(k, 'plus', 17.6, 18, 3, 2.2)],

  // ---- older cut-back redraws, whole again
  'mail-check': plus(base.mail, 'check'), 'user-cog': (i, k) => [base.person(k), cog(k, 18, 16.6, 3.8)], 'user-search': (i, k) => [base.person(k), lens(k, 17, 15.6, 3.4)], 'user-pen': (i, k) => [base.person(k), miniPen(k, 13.6, 20.4, 11, 3.5)],
  'cloud-download': (i, k) => [base.cloud(k, 0.98, 0, -4), mark(k, 'down', 12, 17, 4.2, 2.5), k.bow(15, 3.8, 0.52, 14)], 'cloud-upload': (i, k) => [base.cloud(k, 0.98, 0, -4), mark(k, 'up', 12, 16.8, 4.2, 2.5), k.bow(15, 3.8, 0.52, 14)],
  'cloud-lightning': (i, k) => [base.cloud(k, 0.98, 0, -4), k.gold(k.poly([[13.4, 11.4], [7.8, 17.6], [11.6, 17.6], [10.2, 22.6], [16.2, 15.8], [12.6, 15.8]], 0.5), { plate: 'S' }), k.bow(15, 3.8, 0.52, 14)],
  'battery-charging': (i, k) => [battery(k, 0), k.gold(k.poly([[12.6, 4.4], [6.4, 12.8], [10.4, 12.8], [9, 19.6], [15.2, 11.2], [11.2, 11.2]], 0.6), { plate: 'S' })],
  landmark: (i, k) => [k.rose(k.pill(2, 18.6, 22, 21.4), { plate: 'K' }), k.cream(k.union([5.6, 9.9, 14.1, 18.4].map(x => k.rr(x - 1.3, 9.4, x + 1.3, 19.2, 0.6)))), k.lace('M4 10.4 H20', 0.74, { eyelets: false }), k.body(k.poly([[12, 2.2], [22.2, 8.4], [22.2, 10.4], [1.8, 10.4], [1.8, 8.4]], 0.9)), k.heart(12, 7.3, 3.6, 0)],
  'qr-code': (i, k) => [[[2.8, 2.8], [13.2, 2.8], [2.8, 13.2]].map(([x, y]) => [k.body(k.rr(x, y, x + 8, y + 8, 1.9)), k.cream(k.rr(x + 1.9, y + 1.9, x + 6.1, y + 6.1, 0.8), { ow: 0.45 }), k.satin(k.rr(x + 2.9, y + 2.9, x + 5.1, y + 5.1, 0.5), { plate: 'K', ow: 0.35 })]), k.heart(15.4, 15.6, 4.2, 0), k.rose(k.union(k.rr(18.6, 13.4, 21.2, 16, 0.7), k.rr(13.6, 18.6, 16.2, 21.2, 0.7), k.rr(18.6, 18.6, 21.2, 21.2, 0.7)), { plate: 'A', ow: 0.45 })],
  'external-link': (i, k) => [k.body(k.rr(2.8, 5.4, 18.4, 21, 2.8)), k.cream(k.rr(5, 7.6, 16.2, 18.8, 1.2), { ow: 0.5 }), k.satin(k.tube('M10.4 13.4 L20.6 3.4 M13.8 3.4 H20.6 V10.2', 2.5), { plate: 'A' })],
  edit: (i, k) => [k.cream(k.rr(2.8, 4.4, 19.6, 21.2, 2.6)), k.heart(6.4, 17.4, 3.4, 0), miniPen(k, 8.8, 15.4, 15.4, 4.4)],
  // ---- whole redraws where the skeleton itself is thin or cut back
  'building-2': (i, k) => { const w = (x, ys) => k.cream(k.union(ys.map(y => k.rr(x - 1.1, y, x + 1.1, y + 2.1, 0.5))), { ow: 0.4 }); return [k.rose(k.rr(12, 9, 21.4, 21.4, [0, 2, 0.8, 0]), { plate: 'K' }), k.body(k.rr(2.8, 2.6, 13.4, 21.4, [2.2, 2.2, 0, 0.8])), w(6, [5.4, 9.2, 13]), w(10.2, [5.4, 9.2, 13]), w(17.4, [12, 15.8]), k.satin(k.arch(6.4, 16.6, 9.8, 21.4), { plate: 'A', ow: 0.5 })] },
  'wifi-low': (i, k) => { const arc = r => { const c = Math.SQRT1_2 * r; return `M${12 - c} ${18.4 - c} A${r} ${r} 0 0 1 ${12 + c} ${18.4 - c}` }; return [k.cream(k.tube(`${arc(9.1)} ${arc(13.3)}`, 2.5), { ow: 0.5 }), k.body(k.tube(arc(4.9), 2.5)), k.heart(12, 18.6, 4.4, 0, { plate: 'K' })] },
  'battery-full': (i, k) => battery(k, 3), 'battery-medium': (i, k) => battery(k, 2),
  'tablet-smartphone': (i, k) => [k.body(k.rr(2.4, 2.6, 17, 20.6, 2.6)), k.cream(k.rr(4.2, 4.6, 15.2, 17, 1.1), { ow: 0.5 }), k.pearl(9.7, 18.8, 0.75), k.rose(k.rr(12.4, 9, 21.6, 22, 2.2), { plate: 'A' }), k.cream(k.rr(14, 11.2, 20, 18.6, 0.9), { ow: 0.45, plate: 'A' }), k.pearl(17, 20.3, 0.65, { plate: 'A' }), k.heart(17, 14.9, 3.2, 0)],
  'monitor-speaker': (i, k) => [k.gold(k.tube('M8.4 15 V19.4', 2), { plate: 'A' }), k.body(k.rr(1.8, 3.4, 18.6, 15.8, 2.3)), k.cream(k.rr(3.7, 5.3, 16.7, 13.9, 1), { ow: 0.5 }), k.rose(k.pill(4.4, 18.6, 12.4, 20.8), { plate: 'K' }), k.rose(k.rr(13, 7.6, 22, 21.6, 2.2), { plate: 'A' }), k.pearl(17.5, 11, 1.2, { plate: 'A' }), k.cream(k.disc(17.5, 16.6, 2.8), { ow: 0.5, plate: 'A' }), k.satin(k.disc(17.5, 16.6, 1.2), { ow: 0.4, plate: 'A' })],
  certificate: (i, k) => [k.cream(k.rr(2.2, 3.8, 21.8, 18.4, 2)), rows(k, 'M6 8 H16 M6 11.4 H11.6'), k.satin(k.poly([[13.8, 16], [18.8, 16], [18.8, 22.6], [16.3, 20.8], [13.8, 22.6]], 0.4), { plate: 'A' }), k.gold(k.disc(16.3, 14.8, 3.9), { plate: 'A' }), k.fill(k.heartShape(16.3, 15, 3.4), 'edge', { plate: 'A' }), k.bow(4.2, 5, 0.5, -18)],
  'banknote-arrow-up': (i, k) => [k.body(k.rr(2, 5, 22, 18, 2.2)), k.cream(k.disc(12, 11.5, 3.6), { ow: 0.5 }), k.heart(12, 11.7, 4, 0), k.pearl(5.4, 11.5, 0.8), badge(k, 'up', 18.4, 17.6, 4.2)],
  'brain-cog': (i, k) => { const half = k.union(k.disc(9, 6.4, 3.5), k.disc(6, 10.2, 3.4), k.disc(5.8, 14.4, 3.2), k.disc(9, 17.6, 3.4), k.rr(7, 5, 12, 20.4, 2)); return [k.body(k.union(half, k.mirrorX(half))), k.ink('M12 4.4 V20 M8.6 7.4 C10 7.6 10.4 8.6 10.2 9.6 M5.4 12.4 C7 11.8 8.4 12.6 8.6 13.8 M15.4 7.4 C14 7.6 13.6 8.6 13.8 9.6', 0.85), cog(k, 17, 16.8, 4)] },
  'cloud-moon': (i, k) => [k.gold(k.path('M12.4 3 A6.6 6.6 0 1 0 14.6 12.4 A5.6 5.6 0 0 1 12.4 3 Z'), { plate: 'A' }), base.cloud(k, 0.8, 2.2, 2.6)],
  golf: (i, k) => [k.rose(k.ellipse(11, 19.2, 8.6, 2.6), { plate: 'K' }), k.gold(k.tube('M9 19 V3.6', 1.6), { plate: 'K' }), k.satin(k.poly([[9.2, 2.6], [18.6, 6.4], [9.2, 10.2]], 0.7), { plate: 'A' }), k.pearl(17.4, 16.8, 2.2, { plate: 'A' })],
  skateboard: (i, k) => [k.gold(k.union(k.tube('M7 13 V15.6', 2), k.tube('M17 13 V15.6', 2)), { plate: 'A' }), k.pearl(7, 17.4, 2.4, { plate: 'A' }), k.pearl(17, 17.4, 2.4, { plate: 'A' }), k.body(k.tube('M2.8 8.4 L5.6 11.4 H18.4 L21.2 8.4', 3.4)), k.heart(12, 11.6, 2.6, 0)],
  hand: (i, k) => { const F = [[7.2, 6], [10.3, 4.2], [13.4, 4.6], [16.5, 6.8]]; return [k.body(k.union(F.map(([x, y]) => k.tube([[x, y], [x, 14]], 3.3)), k.rr(5.55, 10.6, 18.15, 20.6, [1, 1, 5, 5]), k.tube('M3.8 12 L8.4 17', 3.3))), k.ink('M8.75 8 V11.8 M11.85 7.2 V11.8 M14.95 8.4 V11.8', 0.6), k.pearls('M7.6 18.8 Q12 21.8 16.4 18.8', 0.72)] },
  'hand-grab': (i, k) => { const F = [[7.2, 9], [10.3, 8], [13.4, 8.2], [16.5, 9.2]]; return [k.body(k.union(F.map(([x, y]) => k.tube([[x, y], [x, 14]], 3.3)), k.rr(5.55, 11, 18.15, 20.4, [1, 1, 5, 5]), k.tube('M4.4 13 L8 16.6', 3.4))), k.ink('M8.75 10.4 V13 M11.85 9.8 V13 M14.95 10.4 V13', 0.6), k.pearls('M7.6 18.4 Q12 21.4 16.4 18.4', 0.72)] },
  'traffic-light': (i, k) => [k.gold(k.pill(4.2, 6.4, 19.8, 8.6), { plate: 'K' }), k.gold(k.pill(4.2, 12, 19.8, 14.2), { plate: 'K' }), k.body(k.rr(6.4, 2.2, 17.6, 21.8, 3.4)), k.satin(k.disc(12, 6.6, 2.3), { plate: 'A' }), k.gold(k.disc(12, 12, 2.3), { plate: 'A' }), k.cream(k.disc(12, 17.4, 2.3), { plate: 'A' })],
  fan: (i, k) => { const blades = [0, 120, 240].map(a => k.path(`M${rotP(parsePath('M12 11 C9.2 9.4 9.2 5.4 12.2 4.8 C14.8 5 15 8.8 12 11 Z')[0].pts, a, 12, 10.6).map(p => p.map(v => v.toFixed(2)).join(' ')).join(' L')} Z`)); return [k.gold(k.tube('M12 17 V20', 2), { plate: 'K' }), k.rose(k.pill(6.6, 19.4, 17.4, 21.8), { plate: 'K' }), k.body(k.disc(12, 10.6, 8.6)), k.cream(k.disc(12, 10.6, 6.7), { ow: 0.5 }), k.rose(k.union(blades), { plate: 'A', ow: 0.45 }), k.heart(12, 10.7, 3.4, 0, { plate: 'A' })] },
  'hand-helping': (i, k) => [k.body(k.union(k.poly([[6, 12.4], [11, 11.4], [16, 13.4], [21.4, 10.2], [21.8, 12.6], [14.6, 19.4], [6, 19]], 1.4), k.tube('M9 13 C12 12 13.6 15.4 16.6 14.6', 2.8))), k.ink('M10 15.8 C12 16.4 14 16.6 16.4 15.8', 0.8), k.rose(k.rr(2.2, 10.8, 6.8, 20.4, 1.2), { plate: 'K' }), k.heart(14, 6.6, 6.4, 0, { plate: 'A' })],
  guitar: (i, k) => [k.gold(k.seg(12.6, 11.4, 19.4, 4.6, 2), { plate: 'A' }), k.rose(k.poly(rotP([[18, 1.6], [22, 1.6], [21.6, 6.4], [18.4, 6.4]], 45, 20, 4), 0.7), { plate: 'A' }), k.body(k.union(k.disc(7.8, 16.2, 5.6), k.disc(12.2, 11.8, 4))), k.cream(k.disc(9.8, 14.2, 2.1), { ow: 0.5, plate: 'A' }), k.satin(k.seg(5.2, 16.2, 7.8, 18.8, 1.5), { plate: 'A', ow: 0.4 }), k.bow(14.6, 9.4, 0.44, 45)],
  violin: (i, k) => [k.gold(k.tube('M12 9 V3.4', 1.9), { plate: 'A' }), k.rose(k.disc(12, 2.9, 1.6), { plate: 'A' }), k.body(k.union(k.disc(12, 10.6, 3.9), k.disc(12, 17, 5), k.rr(9.4, 10, 14.6, 16, 1))), k.ink('M9.4 13.4 C10.4 14 8.6 15.4 9.6 16.2 M14.6 13.4 C13.6 14 15.4 15.4 14.4 16.2 M12 8.4 V18.6', 0.7), k.satin(k.pill(10, 17.6, 14, 19.4), { plate: 'A', ow: 0.4 }), k.bow(12, 7.2, 0.42, 0)],
  'scan-barcode': (i, k) => [k.body(k.tube('M3.4 7.4 V5.4 A2 2 0 0 1 5.4 3.4 H7.4 M16.6 3.4 H18.6 A2 2 0 0 1 20.6 5.4 V7.4 M20.6 16.6 V18.6 A2 2 0 0 1 18.6 20.6 H16.6 M7.4 20.6 H5.4 A2 2 0 0 1 3.4 18.6 V16.6', 2.5)), k.satin(k.union(k.pill(6.9, 7.8, 8.7, 16.2), k.pill(10.1, 7.8, 13.1, 16.2), k.pill(14.7, 7.8, 16.5, 16.2)), { plate: 'A', ow: 0.45 })],
  cube: (i, k) => { const b = k.poly([[12, 2.4], [20.8, 7.2], [20.8, 16.8], [12, 21.6], [3.2, 16.8], [3.2, 7.2]], 1.2); return [k.body(b), k.rose(k.inter(b, k.poly([[12, 12], [22, 6.6], [22, 18], [12, 23]], 0)), { plate: 'K' }), k.cream(k.inter(b, k.poly([[12, 1.6], [22, 6.8], [12, 12.4], [2, 6.8]], 0)), { plate: 'K' }), k.heart(7.6, 14, 3.6, 0)] },
  'loader-circle': (i, k) => [k.cream(k.ring(12, 12, 8.4, 2.9)), k.body(k.tube(k.circlePts(12, 12, 8.4, -90, 180), 2.9)), k.heart(12, 3.6, 5, 0, { plate: 'K' })],
  'circle-dashed': (i, k) => { return [k.body(k.union([0, 2, 4, 6].map(j => k.tube(k.circlePts(12, 12, 8.6, j * 45 - 13, j * 45 + 13), 2.7)))), k.rose(k.union([1, 3, 5, 7].map(j => k.tube(k.circlePts(12, 12, 8.6, j * 45 - 13, j * 45 + 13), 2.7))))] },
  citrus: (i, k) => { const half = r => k.inter(k.disc(12, 7.4, r), k.rect(0, 7.4, 24, 24)); return [k.body(k.union(half(10), k.pill(2, 6.4, 22, 8.4))), k.cream(half(7.9), { ow: 0.45 }), k.rose(k.inter(half(6.9), k.cut(k.rect(0, 8.2, 24, 24), [0, 45, 90, 135, 180].map(a => k.seg(12, 7.4, 12 + 9 * Math.cos(a * D2R), 7.4 + 9 * Math.sin(a * D2R), 1)))), { plate: 'A', ow: 0.4 }), k.bow(19.4, 6.4, 0.48, 16)] },
  watermelon: (i, k) => { const half = r => k.inter(k.disc(12, 6.8, r), k.rect(0, 6.8, 24, 24)); return [k.body(half(10.2)), k.cream(half(8.3), { ow: 0.45 }), k.satin(half(7), { plate: 'A', ow: 0.45 }), k.fill(k.union([[8.4, 9], [12, 10.4], [15.6, 9]].map(([x, y]) => k.ellipse(x, y, 0.6, 0.95))), 'ink', { plate: 'A' })] },
  sandwich: (i, k) => [k.cream(k.poly([[17.6, 3], [21.6, 9.6], [21.6, 11.6], [2.4, 11.6]], 1)), k.lace('M3.4 12.4 H20.6', 0.8, { eyelets: false }), k.satin(k.pill(2.6, 12.2, 21.4, 14.8), { plate: 'A' }), k.rose(k.pill(2.4, 14.2, 21.6, 16.8), { plate: 'A' }), k.cream(k.rr(2.4, 16.2, 21.6, 20.8, [0.6, 0.6, 2, 2]))],
  'life-buoy': (i, k) => { const r = k.cut(k.disc(12, 12, 9.8), k.disc(12, 12, 3.9)); return [k.cream(r), k.satin(k.inter(r, k.union([45, 135, 225, 315].map(a => k.poly(rotP([[10, 1], [14, 1], [13, 9], [11, 9]], a), 0)))), { plate: 'A', ow: 0.5 }), k.bow(12, 3.6, 0.5, 0)] },
  'toggle-right': (i, k) => [k.body(k.pill(1.8, 5.6, 22.2, 18.4)), k.cream(k.disc(15.8, 12, 4.8), { plate: 'A' }), k.heart(15.8, 12.2, 4.2, 0, { plate: 'A' })],
  'door-closed': (i, k) => [k.rose(k.rr(3.8, 2.2, 20.2, 21.6, 2)), k.body(k.rr(6, 4.2, 18, 21.6, [1.4, 1.4, 0, 0])), k.cream(k.rr(8.4, 6.6, 15.6, 12, 1), { ow: 0.45 }), k.pearl(15.4, 14.8, 1, { plate: 'A' }), k.bow(12, 7, 0.44, 0), k.gold(k.pill(2.4, 20.4, 21.6, 22.4), { plate: 'K' })],
  skull: (i, k) => [k.cream(k.union(k.ellipse(12, 10.4, 9, 8.2), k.rr(7.4, 14, 16.6, 21.4, 1.8))), k.satin(k.union(k.heartShape(8.3, 11.4, 5.2), k.heartShape(15.7, 11.4, 5.2)), { plate: 'A', ow: 0.45 }), k.ink('M12 14.4 L11.4 15.6 H12.6 Z M10.4 18.4 V20.6 M13.6 18.4 V20.6', 0.8), k.bow(17.8, 4.2, 0.55, 20)],
  bat: (i, k) => { const w = k.path('M11 9.4 C8.8 6.4 5.6 5.4 1.6 6.2 C3.4 8.4 3.6 11 3 13.6 C4.8 12.6 6.2 13 7 14.8 C8.2 13.4 9.8 13.8 11 16 Z'); return [k.rose(k.union(w, k.mirrorX(w)), { plate: 'A' }), k.body(k.union(k.ellipse(12, 12.4, 3.4, 5.4), k.poly([[9, 9.6], [9.2, 4.4], [12, 7.6]], 0.3), k.poly([[15, 9.6], [14.8, 4.4], [12, 7.6]], 0.3))), k.ink(k.union(k.disc(10.8, 10.4, 0.7), k.disc(13.2, 10.4, 0.7)), 0), k.bow(12, 14, 0.42, 0)] },
  'spider-web': (i, k) => { const pt = (a, r) => [12 + r * Math.cos(a * D2R), 12 + r * Math.sin(a * D2R)], A = Array.from({ length: 8 }, (_, j) => j * 45 + 22.5); const loop = r => `M${A.map((a, j) => { const b = a + 45, m = pt(a + 22.5, r * 0.74), q = pt(b, r); return (j ? '' : pt(a, r).join(' ') + ' ') + `Q${m.join(' ')} ${q.join(' ')}` }).join(' ')} Z`; return [k.cream(k.path(loop(10.6))), k.ink(k.union(k.tube(A.slice(0, 4).map(a => `M${pt(a, 9.6).join(' ')} L${pt(a + 180, 9.6).join(' ')}`).join(' '), 0.7), k.tube(loop(7), 0.75), k.tube(loop(3.9), 0.75)), 0), k.heart(12, 12.2, 3.8, 0)] },
  mosque: (i, k) => [k.gold(k.tube('M19.4 9 V4', 1.5), { plate: 'A' }), k.rose(k.union(k.rr(17.4, 8.4, 21.4, 21.2, 0.8), k.poly([[17, 9.6], [19.4, 4.8], [21.8, 9.6]], 0.6)), { plate: 'A' }), k.gold(k.tube('M9.6 5.4 V2.6', 1.5), { plate: 'A' }), k.rose(k.path('M3.6 12.6 C2.6 8.4 7.4 7.8 9.6 4.4 C11.8 7.8 16.6 8.4 15.6 12.6 Z'), { plate: 'K' }), k.body(k.rr(2.4, 11.8, 16.8, 21.2, 1.2)), k.satin(k.arch(7.4, 14, 11.8, 21.2), { plate: 'A' }), k.pearl(4.9, 15.6, 0.75), k.pearl(14.3, 15.6, 0.75)],
  weight: (i, k) => [k.body(k.rr(2.8, 3.4, 21.2, 20.6, 3)), k.cream(k.union(k.inter(k.disc(12, 10.6, 5), k.rect(0, 0, 24, 10.6)), k.pill(7, 9.4, 17, 11.8)), { ow: 0.5 }), k.satin(k.tube('M12 10.4 L14 7.6', 1.2), { plate: 'A', ow: 0.35 }), k.heart(12, 16, 4, 0), k.bow(4.6, 4.8, 0.5, -18)],
  microwave: (i, k) => [k.body(k.rr(1.8, 4.6, 22.2, 19.4, 2.4)), k.cream(k.rr(4, 6.8, 15, 17.2, 1.4), { ow: 0.5 }), k.heart(9.5, 12.2, 4.6, 0, { mat: 'rose' }), k.gold(k.disc(18.6, 9.2, 1.4), { plate: 'A', ow: 0.4 }), k.pearl(18.6, 13, 0.85, { plate: 'A' }), k.pearl(18.6, 16, 0.85, { plate: 'A' })],
  fence: (i, k) => [k.rose(k.union(k.pill(2, 9.4, 22, 11.8), k.pill(2, 15, 22, 17.4)), { plate: 'A' }), ...[5.2, 12, 18.8].map(x => k.cream(k.poly([[x - 2.2, 21.2], [x - 2.2, 6], [x, 3], [x + 2.2, 6], [x + 2.2, 21.2]], 0.7))), k.heart(12, 13.4, 3.4, 0)],
  piano: (i, k) => [k.body(k.rr(2.4, 3.6, 21.6, 20.4, 2.4)), k.cream(k.rr(4.2, 8, 19.8, 18.8, 0.9), { ow: 0.45 }), k.ink('M8.1 13 V18.6 M12 8.2 V18.6 M15.9 13 V18.6', 0.7), k.satin(k.union(k.rr(7, 8, 9.2, 14.2, 0.6), k.rr(14.8, 8, 17, 14.2, 0.6)), { plate: 'A', ow: 0.4 }), k.bow(12, 5.8, 0.42, 0)],
  aperture: (i, k) => { const A = Array.from({ length: 6 }, (_, j) => j * 60); return [k.gold(k.disc(12, 12, 9.8)), k.body(k.disc(12, 12, 8.2), { ow: 0.45, detail: k.tube(A.map(a => { const [p, q] = rotP([[8.6, 10], [16.6, 5.4]], a); return `M${p.join(' ')} L${q.join(' ')}` }).join(' '), 0.75) }), k.cream(k.poly(A.map(a => rotP([[8.4, 10]], a)[0]), 0.3), { plate: 'A', ow: 0.45 }), k.heart(12, 12.2, 3.6, 0)] },
  'grid-3x3': (i, k) => [[0, 1, 2].flatMap(y => [0, 1, 2].map(x => ((x + y) % 2 ? k.cream : x === 1 && y === 1 ? k.satin : k.body)(k.rr(2.8 + x * 6.4, 2.8 + y * 6.4, 8.4 + x * 6.4, 8.4 + y * 6.4, 1.4), { plate: 'K', ow: 0.5 })))],
  'key-square': (i, k) => [k.body(k.rr(2.8, 2.8, 21.2, 21.2, 3)), k.gold(k.union(k.tube('M10 14 L16.8 7.2', 1.9), k.tube('M14.6 9.4 L16.2 11 M16.4 7.6 L17.8 9', 1.7), k.disc(8.8, 15.2, 3.2)), { plate: 'A' }), k.cream(k.disc(8.8, 15.2, 1.3), { plate: 'A', ow: 0.4 })],
  heater: (i, k) => [k.fill(k.tube('M7 7 C5.8 5.8 8.2 4.4 7 2.8 M12 7 C10.8 5.8 13.2 4.4 12 2.8 M17 7 C15.8 5.8 18.2 4.4 17 2.8', 1.4), 'c2', { plate: 'S' }), k.gold(k.tube('M6 18 V20.8 M18 18 V20.8', 2), { plate: 'A' }), k.body(k.union([4.8, 8.4, 12, 15.6, 19.2].map(x => k.pill(x - 2.1, 9, x + 2.1, 19.4)))), k.ink('M6.6 11 V17.4 M10.2 11 V17.4 M13.8 11 V17.4 M17.4 11 V17.4', 0.8), k.bow(12, 10, 0.5, 0)],
  unplug: (i, k) => { const half = [k.gold(k.union(k.tube(rotP([[10.2, 9.6], [10.2, 12.2]], 45), 1.6), k.tube(rotP([[13.8, 9.6], [13.8, 12.2]], 45), 1.6)), { plate: 'A' }), k.gold(k.tube(rotP([[12, 2], [12, -1.6]], 45), 2), { plate: 'K' }), k.rose(k.poly(rotP([[8.4, 1.6], [15.6, 1.6], [15.6, 6], [14.6, 8.8], [9.4, 8.8], [8.4, 6]], 45), 1.4), { plate: 'K' })]; return [half, k.gold(k.tube(rotP([[12, 22], [12, 25.4]], 45), 2), { plate: 'K' }), k.body(k.poly(rotP([[8.4, 22], [15.6, 22], [15.6, 17.4], [14.6, 14.6], [9.4, 14.6], [8.4, 17.4]], 45), 1.4))] },
  'cassette-tape': (i, k) => [k.body(k.rr(1.8, 4.4, 22.2, 19.6, 2.4)), k.cream(k.pill(4.4, 7, 19.6, 13.8), { ow: 0.5 }), k.satin(k.union(k.disc(8, 10.4, 2), k.disc(16, 10.4, 2)), { plate: 'A', ow: 0.45 }), k.fill(k.union(k.disc(8, 10.4, 0.7), k.disc(16, 10.4, 0.7)), 'edge', { plate: 'A' }), k.rose(k.poly([[7.4, 15.4], [16.6, 15.4], [17.8, 19.4], [6.2, 19.4]], 0.5), { plate: 'K', ow: 0.5 })],
  'choco-strawberry': (i, k) => { const b = k.path('M12 5.6 C16.6 4.4 20.6 7 20 11.4 C19.4 16 15.4 20.4 12 21.8 C8.6 20.4 4.6 16 4 11.4 C3.4 7 7.4 4.4 12 5.6 Z'); return [k.satin(b, { plate: 'K' }), k.cream(k.inter(b, k.path('M2 10.6 C4 13 6 13 7.6 11.2 C9.2 13.4 10.6 13.8 12 11.8 C13.4 13.8 15 13.4 16.4 11.2 C18 13 20 13 22 10.6 V24 H2 Z')), { plate: 'A', ow: 0.5 }), k.body(k.poly([[12, 7.6], [7, 7.4], [9.6, 5], [8.4, 2.4], [12, 3.8], [15.6, 2.4], [14.4, 5], [17, 7.4]], 0.6), { plate: 'A', ow: 0.5 }), k.heart(12, 16.6, 3.4, 0)] },
}
export const familyOf = icon => icon && !icon.params && icon.category !== 'loader' && Object.hasOwn(FAMILY, icon.name) ? FAMILY[icon.name] : null
