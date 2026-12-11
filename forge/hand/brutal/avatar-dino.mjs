// forge/hand/brutal/avatar-dino.mjs — a friendly little T-rex standing to the right: one smooth green silhouette (round
// head with a long snout, neck, chubby body, tapering tail, two stubby legs with a clear gap) with three pink back
// plates, a big eye with a catch-light, a smile and a tiny arm; 2.2 ink rim, hard shadow, paper keyline. Replaces the
// generated drawing, whose spiky lumpy outline merged legs and tail into a blob lizard. The silhouette is one kernel
// union, so the outline is smooth with no seams. Roles: body c1, plates c2, eye shine, ink.
// Motion: the spec sways the whole figure about 8.5 21.5; body wm-k, shadow wm-shadow.
import { normalize, unionSets } from '../../kernel/bool.mjs'
import { circle, simplify, parsePath } from '../../kernel/geom.mjs'
const INK = 'var(--with-brutal-ink, #16130F)'
const PAPER = 'var(--with-brutal-shine, #FFFDF5)'
const W = 2.2, S = -0.6, O = 1.25, HALO = 1.6
const f = n => +n.toFixed(2)
const AR = { M: 2, L: 2, C: 6, Q: 4, H: 1, V: 1, A: 7, Z: 0 }
// move an absolute path by dx dy
function sh(d, dx, dy) {
  let out = ''
  for (const [, cmd, args] of d.matchAll(/([A-Za-z])([^A-Za-z]*)/g)) {
    const n = (args.match(/-?\d*\.?\d+/g) || []).map(Number), k = AR[cmd]
    out += cmd
    for (let i = 0; i < n.length; i++) {
      const j = k ? i % k : 0
      let v = n[i]
      if (cmd === 'H') v += dx
      else if (cmd === 'V') v += dy
      else if (cmd === 'A') { if (j === 5) v += dx; else if (j === 6) v += dy }
      else v += j % 2 ? dy : dx
      out += (i ? ' ' : '') + f(v)
    }
  }
  return out
}
const disc = (cx, cy, r) => `M${f(cx - r)} ${f(cy)}A${r} ${r} 0 1 1 ${f(cx + r)} ${f(cy)}A${r} ${r} 0 1 1 ${f(cx - r)} ${f(cy)}Z`
const line = (c, w) => ({ stroke: c, 'stroke-width': f(w), 'stroke-linejoin': 'round', 'stroke-linecap': 'round' })
// one layer of parts: paper keyline (reads on dark) -> hard ink shadow -> colour + ink outline
// part: { d, fill = 'none', w = W, shadow = true, off = O, cls = 'wm-k' }
function layer(parts) {
  const halo = [], shad = [], main = []
  for (const { d, fill = 'none', w = W, shadow = true, off = O, cls = 'wm-k', ink = true } of parts) {
    const base = sh(d, S, S), moved = sh(d, S + off, S + off)
    const back = cls === 'wm-k' ? 'wm-shadow' : cls
    const open = fill === 'none'
    halo.push(['path', { d: base, fill: open ? 'none' : PAPER, ...line(PAPER, (ink ? w : 0) + HALO), class: back }])
    if (shadow) {
      halo.push(['path', { d: moved, fill: open ? 'none' : PAPER, ...line(PAPER, (ink ? w : 0) + HALO), class: back }])
      shad.push(['path', { d: moved, fill: open ? 'none' : INK, ...(ink ? line(INK, w) : {}), class: back }])
    }
    main.push(['path', { d: base, fill, ...(ink ? line(INK, w) : {}), class: cls }])
  }
  return [...halo, ...shad, ...main]
}
const BODY = 'var(--with-brutal-c1, #3DDC97)', PLATE = 'var(--with-brutal-c2, #FF6BA8)', EYE = 'var(--with-brutal-shine, #FFFDF5)'
const ell = (cx, cy, rx, ry) => circle(0, 0, 1, 0.05).map(([x, y]) => [cx + x * rx, cy + y * ry])
const poly = d => parsePath(d, 0.2)[0].pts
const ringD = r => 'M' + simplify(r, 0.03, true).map(p => `${f(p[0])} ${f(p[1])}`).join('L') + 'Z'
function silhouette() {
  const parts = [
    ell(15.75, 6.5, 4.25, 3.25),                 // head
    ell(18, 7.75, 3, 2),                         // snout / jaw
    poly('M11.75 8.5 L15.5 8.5 L15.25 14 L11 14 Z'), // neck
    ell(10.5, 14.5, 5, 4),                       // body
    poly('M7 12 C5 14 3.5 16.5 2.5 19.25 C5 18.75 7.5 17.75 9 16.75 Z'), // tail
    poly('M7.75 16 H11 V20.25 A0.75 0.75 0 0 1 10.25 21 H8.5 A0.75 0.75 0 0 1 7.75 20.25 Z'), // back leg
    poly('M12.25 16 H15 V20.25 A0.75 0.75 0 0 1 14.25 21 H13 A0.75 0.75 0 0 1 12.25 20.25 Z'), // front leg
  ]
  return unionSets(parts.map(normalize)).filter(r => r.length > 2).map(ringD).join('')
}
const PLATES = 'M6.25 11.75 L5.25 8.75 L8.5 10 Z M8.75 10 L9 6.75 L11.5 9 Z M11.5 7 L13 4.25 L13.75 7.5 Z'
export default function render() {
  const SIL = silhouette()
  return [
    ...layer([{ d: PLATES, fill: PLATE, w: 1.8 }, { d: SIL, fill: BODY }]),
    ['path', { d: sh(disc(16.5, 5.75, 1.35), S, S), fill: EYE, ...line(INK, 1.2), class: 'wm-k' }],
    ['path', { d: sh(disc(16.8, 5.95, 0.65), S, S), fill: INK, class: 'wm-k' }],
    ['path', { d: sh('M16.25 9.25 C17.25 10 18.75 10 19.75 9', S, S), fill: 'none', ...line(INK, 1.2), class: 'wm-k' }],
    ['path', { d: sh('M15.25 14 L16.75 15', S, S), fill: 'none', ...line(INK, 1.6), class: 'wm-k' }],
  ]
}
