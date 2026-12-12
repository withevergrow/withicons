// forge/hand/brutal/avatar-person-wheelchair.mjs — a person seated in a chunky wheelchair, drawn like the brutal avatars:
// a filled skin head with a hair cap and a solid blue body (torso, thigh and shin in one flat shape), over a big
// tint wheel with an ink hub (the ISO wheelchair pose), a backrest bar and a footplate; 2.2 ink, hard shadow, paper
// keyline. Replaces the earlier tube figure (hollow wheel, thin limb, pink dot) that was off-style next to the filled
// avatar siblings and ambiguous at 24px. Roles: skin c1, hair c2, clothing c4, wheel tint, ink.
// Motion: the spec breathes the whole icon; figure + chair wm-k, shadow wm-shadow.
const INK = 'var(--with-brutal-ink, #16130F)'
const PAPER = 'var(--with-brutal-shine, #FFFDF5)'
const W = 1.4, S = -0.45, O = 0.9, HALO = 1.6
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
const SKIN = 'var(--with-brutal-c1, #F7D7BE)', HAIR = 'var(--with-brutal-c2, #714B35)'
const CLOTH = 'var(--with-brutal-c4, #4D7CFE)', TINT = 'var(--with-brutal-tint, #FFF0E4)'
const HEAD = disc(10, 5, 2.9)
const HAIRCAP = 'M7.4 4.6 C7.5 2.95 8.6 2.1 10 2.1 C11.4 2.1 12.5 2.95 12.6 4.6 C11.25 3.75 8.75 3.75 7.4 4.6 Z'
const BODY = 'M7 11 C7 9.6 8.25 8.75 9.75 8.75 C11.25 8.75 12.5 9.6 12.5 11 H16 C17 11 17.75 11.75 17.75 12.75 V19 H14.25 V14.5 ' +
  'H9.25 C8 14.5 7 13.5 7 12.25 Z'
const BACK = 'M4.25 8.25 V13.5'
const WHEEL = disc(8.25, 17, 4.75)
const FOOT = 'M13.75 20.75 H19.25'
const P = 1.7 // the person's ink, as on the brutal avatars
export default function render() {
  return [
    ...layer([{ d: BACK }, { d: WHEEL, fill: TINT }]),
    ['path', { d: sh(disc(8.25, 17.75, 1.2), S, S), fill: INK, class: 'wm-k' }],
    ...layer([{ d: BODY, fill: CLOTH, w: P }, { d: HEAD, fill: SKIN, w: P }, { d: FOOT, w: 1.3 }]),
    ['path', { d: sh(HAIRCAP, S, S), fill: HAIR, ...line(INK, 1), class: 'wm-k' }],
  ]
}
