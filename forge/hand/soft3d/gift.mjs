// forge/hand/soft3d/gift.mjs — one wrapped present seen from the front: a red box under a slightly wider lid band, one gold
// ribbon running straight down the middle of lid and box (its bottom follows the box's thickness), and a symmetric two-loop
// gold bow with short notched tails centred on the lid. Replaces the generated drawing, whose bow and ribbon drifted off
// the box and whose lid read as a crumpled lump.
// Roles: box c1, ribbon + bow c2, bow folds shadow, light shine. Motion: whole icon wm-k (rock, tada), shadow, shine.
const N = 'gift'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// rounded rect, clockwise
const rr = (x, y, w, h, r) => `M${q(x + r, y)}L${q(x + w - r, y)}A${r} ${r} 0 0 1 ${q(x + w, y + r)}L${q(x + w, y + h - r)}A${r} ${r} 0 0 1 ${q(x + w - r, y + h)}L${q(x + r, y + h)}A${r} ${r} 0 0 1 ${q(x, y + h - r)}L${q(x, y + r)}A${r} ${r} 0 0 1 ${q(x + r, y)}Z`
const poly = (...p) => 'M' + p.map(([x, y]) => q(x, y)).join('L') + 'Z'
// move an absolute M L C Q A Z path; wall() stacks moved copies into the lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQA])([^MLCQAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx, dy, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
// mirror an absolute M L C Z path about x = 12
const mx = d => d.replace(/([MLC])([^MLCZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).map(Number).map((x, i) => i % 2 ? x : 24 - x).map(f).join(' '))
const SH = v('shadow', '#61111B'), SN = v('shine', '#FFFFFF')
const C1 = v('c1', '#D7263D'), C2 = v('c2', '#F2C14E')
const GRADS = () => ['defs', {}, [
  // face light from the upper left
  ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.22)]],
  // rounded bow loops and knot
  ['radialGradient', { id: id(1), cx: 0.35, cy: 0.3, r: 0.75 }, [stop(0, SN, 0.5), stop(0.45, SN, 0), stop(1, SH, 0.3)]],
  // the ribbon band, rounded across its width
  ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.32), stop(0.35, SN, 0), stop(0.6, SH, 0), stop(1, SH, 0.3)]],
]]

// geometry (24 grid): lid band 3.4..20.6 x 8.4..12, box 4.4..19.6 x 11.8..20.4, ribbon 10.6..13.4, thickness (0.8, 0.8)
const D = 0.8, RX0 = 10.6, RX1 = 13.4
const BODY = rr(4.4, 11.8, 15.2, 8.6, 1.5)
const LID = rr(3.4, 8.4, 17.2, 3.6, 1.2)
const LOOP = 'M12 8C9.8 8.7 5.8 8.4 5.8 5.7C5.8 3.4 8.3 2.9 9.9 4.3C11 5.3 11.7 6.6 12 8Z'
const FOLD = 'M11.1 7.4C9.6 7.6 7.5 7.2 7.5 5.8C7.5 4.8 8.6 4.6 9.4 5.2C10.2 5.8 10.8 6.6 11.1 7.4Z'
const TAIL = 'M11.3 8.1L12.4 8.9L10.1 11.5L9.6 10.7L8.6 10.9Z'

export default function render() {
  const out = []
  const line = (c, d, w, op, cls = 'wm-k') => out.push(P(d, { fill: 'none', stroke: c, 'stroke-width': w, 'stroke-opacity': op, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls))
  // an extruded block: shaded wall to the lower right, face, light, thin rim
  const blk = (d, col, { dx = D, dy = D, g = 0, rim = 0.3, ws = 0.34 } = {}) => {
    if (dx || dy) { const W = wall(d, dx, dy); out.push(P(W, { fill: col }), P(W, { fill: SH, 'fill-opacity': ws })) }
    out.push(P(d, { fill: col }), P(d, { fill: url(g) }))
    if (rim) out.push(P(d, { fill: 'none', stroke: SH, 'stroke-opacity': rim, 'stroke-width': 0.45 }))
  }
  // the ribbon on a face from y0 to y1, and straight on down over that block's bottom thickness
  const ribbon = (y0, y1) => {
    const W = poly([RX0, y1 - 0.2], [RX1, y1 - 0.2], [RX1, y1 + D], [RX0, y1 + D])
    out.push(P(W, { fill: C2 }), P(W, { fill: SH, 'fill-opacity': 0.34 }))
    const F = poly([RX0, y0], [RX1, y0], [RX1, y1], [RX0, y1])
    out.push(P(F, { fill: C2 }), P(F, { fill: url(2) }))
    line(SH, `M${q(RX0, y0)}L${q(RX0, y1)}M${q(RX1, y0)}L${q(RX1, y1)}`, 0.35, 0.22)
  }

  // contact shadow
  ;[[1, 0.06], [0.8, 0.08], [0.58, 0.11]].forEach(([k, o]) => out.push(P(ell(12.4, 21.5, 9.6 * k, 1.15 * k), { fill: SH, 'fill-opacity': o }, 'wm-shadow')))
  // the box and its ribbon
  blk(BODY, C1)
  ribbon(11.8, 20.4)
  // the lid shades the box just under it, then the lid band and its ribbon
  out.push(P(mv(LID, 0.3, 0.75), { fill: SH, 'fill-opacity': 0.2 }))
  blk(LID, C1)
  ribbon(8.4, 12)
  // the bow: tails first, then two mirrored loops with their inner folds, then the knot on top
  for (const d of [TAIL, mx(TAIL)]) {
    out.push(P(mv(d, 0.25, 0.3), { fill: SH, 'fill-opacity': 0.22 }))
    blk(d, C2, { dx: 0, dy: 0, g: 1, rim: 0.18 })
    out.push(P(d, { fill: SH, 'fill-opacity': 0.24 }))
  }
  for (const [lp, fd] of [[LOOP, FOLD], [mx(LOOP), mx(FOLD)]]) {
    blk(lp, C2, { dx: 0.45, dy: 0.5, g: 1, rim: 0.3 })
    out.push(P(fd, { fill: SH, 'fill-opacity': 0.26 }))
  }
  const KNOT = rr(10.65, 6.55, 2.7, 2.5, 1)
  out.push(P(mv(KNOT, 0.2, 0.3), { fill: SH, 'fill-opacity': 0.25 }))
  blk(KNOT, C2, { dx: 0.3, dy: 0.35, g: 1, rim: 0.32 })

  // lit edges on the upper left, shade on the lower right, one specular on the lid and one on the left loop
  line(SN, 'M5.2 13.4V18.8', 0.55, 0.5, 'wm-shine')
  line(SN, 'M4.1 10.9V9.7Q4.1 9.1 4.8 9.1H9.4', 0.6, 0.7, 'wm-shine')
  line(SN, 'M7 4.6Q7.5 3.9 8.5 4', 0.6, 0.75, 'wm-shine')
  line(SN, 'M11.3 7.2Q11.4 7 11.8 7', 0.45, 0.6, 'wm-shine')
  line(SH, 'M19.9 9.6V11.1', 0.5, 0.14)
  line(SH, 'M18.9 13.2V19.2', 0.5, 0.14)
  return [GRADS(), ...out]
}
