// forge/hand/brutal/user-x.mjs — the brutal user (yellow head + shoulders, 2.2 ink, hard shadow) with a red c2
// badge disc up right holding a bold ink X, stuck on with its own small shadow and a paper moat. Replaces the
// generated drawing, whose bare ink X vanished on dark pages. Roles: person c1, badge c2, ink, paper keyline shine.
// Motion: the spec wiggles parts.S about 19 10; badge + check are wm-s, figure wm-k.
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
const C1 = 'var(--with-brutal-c1, #FFD23F)', BADGE = 'var(--with-brutal-c2, #FF6BA8)'
const HEAD = disc(7.75, 7, 3.75)
const BODY = 'M2.5 20.25 V18.75 C2.5 15.6 4.75 13.75 7.75 13.75 C10.75 13.75 13 15.6 13 18.75 V20.25 Z'
const BX = 18, BY = 10.25, BR = 4
export default function render() {
  return [
    ...layer([{ d: HEAD, fill: C1 }, { d: BODY, fill: C1 }]),
    ...layer([{ d: disc(BX, BY, BR), fill: BADGE, w: 1.7, off: 0.95, cls: 'wm-s' }]),
    ...layer([{ d: `M${BX - 1.3} ${BY - 1.3}L${BX + 1.3} ${BY + 1.3}M${BX + 1.3} ${BY - 1.3}L${BX - 1.3} ${BY + 1.3}`, w: 1.7, shadow: false, cls: 'wm-s' }]).filter(n => n[1].stroke === INK),
  ]
}
