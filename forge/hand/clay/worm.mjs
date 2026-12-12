// forge/hand/clay/worm.mjs — a cheerful pink clay earthworm: a chain of plump ring segments that grows from a thin tail
// on the left, humps across the ground and rears up into a round head on the right with two glossy eyes and a smile;
// pressed creases between the rings keep the segments readable. The generated drawing was a squiggle with scattered dots.
// Drawn for the clay model (_clay-core build): same wall, glow, lip, specular and ground shadow as the family.
import { parsePath, circle } from '../../kernel/geom.mjs'
import { setOf, unionSets, differenceSets, intersectSets, roundStrokeSet, dilate, erode } from '../../kernel/bool.mjs'
import { build, ellD } from '../../styles/_clay-core.mjs'
import { colorsFor } from '../../styles/_clay-color.mjs'
import { K } from '../../styles/_clay-model.mjs'

const r2 = n => Math.round(n * 100) / 100
// skeleton space -> the clay model's drawing space (scale about the centre, lifted for wall + shadow)
const tf = (x, y) => [r2((x - 12) * K.SCALE + 12 + K.TX), r2((y - 12) * K.SCALE + 12 + K.TY)]
const T = d => d.replace(/(-?\d*\.?\d+)[ ,]+(-?\d*\.?\d+)/g, (m, a, b) => tf(+a, +b).join(' '))
const ringD = R => R.map(r => 'M' + r.map(p => tf(p[0], p[1]).join(' ')).join('L') + 'Z').join('')
const rings = d => parsePath(d).map(s => s.pts)
const disc = (x, y, r) => circle(x, y, r, 0.2)
const ell = (cx, cy, rx, ry, rot = 0) => {
  const c = Math.cos(rot * Math.PI / 180), s = Math.sin(rot * Math.PI / 180)
  return Array.from({ length: 56 }, (_, i) => { const t = i / 56 * 2 * Math.PI, x = rx * Math.cos(t), y = ry * Math.sin(t); return [cx + x * c - y * s, cy + x * s + y * c] })
}
// a tiny closed loop: tells the model which plate a fill belongs to (its tube is a disc hidden inside that fill)
const pin = (x, y, plate = 'K') => ({ pts: [[x, y], [x + 0.04, y], [x, y + 0.04]], closed: true, plate })
const lineOf = (d, plate = 'K') => parsePath(d).map(s => ({ pts: s.pts, closed: s.closed, plate }))
// a skeleton in the shape the clay model reads: lines (plates), fills (region sets), cutouts (closed sets or open lines)
function skeleton(name, lines, fills, cuts = []) {
  return {
    name, paths: [],
    lines: lines.flat().map((l, i) => ({ ...l, pathId: 'p' + i })),
    fills: fills.map(set => ({ set })),
    cutouts: cuts.map(c => ({ subs: c.open ? [{ pts: c.open, closed: false }] : c.map(pts => ({ pts, closed: true })) })),
  }
}
// palettes still set the roles; only the fallback hex of these roles changes
function recolor(n, map) {
  if (!Array.isArray(n)) return n
  const [tag, a, kids] = n, b = {}
  for (const k in a) b[k] = typeof a[k] === 'string' ? a[k].replace(/var\(--with-clay-([a-z0-9]+), #[0-9A-Fa-f]+\)/g, (m, r) => map[r] ? `var(--with-clay-${r}, ${map[r]})` : m) : a[k]
  return kids ? [tag, b, kids.map(c => recolor(c, map))] : [tag, b]
}

const PINK = { c1: '#FF7FA8', tint: '#FFE3EC', shadow: '#6A1036' }
// segment centres and radii, tail -> head
// drawn at 1:1, then grown 10% about the body's centre to match the family's optical size
const G = 1.1, gx = x => r2(12.3 + (x - 12) * G), gy = y => r2(15 + (y - 15) * G)
const SEG0 = [[3.1, 18.6, 1.35], [5.2, 18.2, 1.75], [7.6, 17.2, 2.05], [10.2, 15.9, 2.25], [12.9, 15.6, 2.3], [15.4, 16.4, 2.2], [17.6, 14.6, 2.25]]
const HEAD0 = [18.3, 9.6, 3.6]
const SEG = SEG0.map(([x, y, r]) => [gx(x), gy(y), r * G]), HEAD = [gx(HEAD0[0]), gy(HEAD0[1]), HEAD0[2] * G]
const gp = pts => pts.map(([x, y]) => [gx(x), gy(y)])

export default function render(icon) {
  const name = (icon && icon.name) || 'worm'
  const parts = [...SEG.map(([x, y, r]) => setOf([disc(x, y, r)])), setOf([disc(HEAD[0], HEAD[1], HEAD[2])])]
  // a neck piece joining the last ring to the head
  parts.push(setOf([gp([[16.1, 14.6], [16.6, 10.6], [20.4, 11.2], [19.6, 15.2]])]))
  const body = unionSets(parts)
  // creases across the body between rings
  const all = [...SEG, [HEAD[0], HEAD[1] + 0.6, 2.6]]
  const creases = []
  for (let i = 0; i < all.length - 1; i++) {
    const [x0, y0, ra] = all[i], [x1, y1, rb] = all[i + 1]
    const mx = (x0 * rb + x1 * ra) / (ra + rb), my = (y0 * rb + y1 * ra) / (ra + rb)
    const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, h = Math.min(ra, rb) * 0.62
    if (i === 0) continue
    creases.push({ open: [[mx + nx * h, my + ny * h], [mx + dx / L * 0.25, my + dy / L * 0.25], [mx - nx * h, my - ny * h]] })
  }
  const eyes = gp([[17.3, 8.9], [20, 8.9]]).map(([x, y]) => [ell(x, y, 0.66, 0.84)])
  const sk = skeleton(name, [pin(12.9, 15.6, 'K'), pin(HEAD[0], HEAD[1] + 1, 'K')], [body], [...creases, ...eyes])
  const nodes = build(sk)
  if (!nodes) return nodes
  const { col } = colorsFor(sk)
  // rosy cheeks and a small smile on the face
  for (const [x, y] of gp([[16.4, 10.6], [21, 10.6]])) { const [cx, cy] = tf(x, y); nodes.push(['path', { d: ellD(cx, cy, 0.62, 0.38), fill: col('c3'), 'fill-opacity': 0.45, class: 'wm-k' }]) }
  nodes.push(['path', { d: T(`M${gx(17.9)} ${gy(10.5)}Q${gx(18.65)} ${gy(11.35)} ${gx(19.4)} ${gy(10.5)}`), stroke: col('ink'), 'stroke-width': 0.42, 'stroke-linecap': 'round', class: 'wm-k' }])
  return nodes.map(n => recolor(n, PINK))
}
