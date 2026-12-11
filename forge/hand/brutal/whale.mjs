// forge/hand/brutal/whale.mjs — a fat round brutal whale swimming left: a big blue body that sweeps up into a flat tail
// fluke raised on the right, a cream belly band, an ink eye and a clean blue two-jet spout above the head.
// Replaces the generated drawing, whose flat body and wiggly ink spout read as a bird or a fish.
// House recipe: one ink weight, flat fills, hard ink shadow down-right, paper keyline for dark pages.
// Roles: body c3, belly shine, spout c3, ink. Motion: the spout is parts.S (wm-s, rise), body wm-k, shadow wm-shadow.
const INK = 'var(--with-brutal-ink, #16130F)'
const PAPER = 'var(--with-brutal-shine, #FFFDF5)'
const C1 = 'var(--with-brutal-c1, #FFD23F)', C2 = 'var(--with-brutal-c2, #FF6BA8)'
const C3 = 'var(--with-brutal-c3, #4D7CFE)', C4 = 'var(--with-brutal-c4, #3DDC97)'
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
// part: { d, fill = 'none', w = W, shadow = true, off = O, cls = 'wm-k', ink = true, halo = true }
function layer(parts) {
  const halo = [], shad = [], main = []
  for (const { d, fill = 'none', w = W, shadow = true, off = O, cls = 'wm-k', ink = true, keyline = true } of parts) {
    const base = sh(d, S, S), moved = sh(d, S + off, S + off)
    const back = cls === 'wm-k' ? 'wm-shadow' : cls
    const open = fill === 'none'
    if (keyline) halo.push(['path', { d: base, fill: open ? 'none' : PAPER, ...line(PAPER, (ink ? w : 0) + HALO), class: back }])
    if (shadow) {
      halo.push(['path', { d: moved, fill: open ? 'none' : PAPER, ...line(PAPER, (ink ? w : 0) + HALO), class: back }])
      shad.push(['path', { d: moved, fill: open ? 'none' : INK, ...(ink ? line(INK, w) : {}), class: back }])
    }
    main.push(['path', { d: base, fill, ...(ink ? line(INK, w) : {}), class: cls }])
  }
  return [...halo, ...shad, ...main]
}
const A = 1.6, OA = 1
const BODY = 'M2.5 14 C2.5 10.75 5.25 8.75 9 8.75 C12.75 8.75 14.75 10.5 16.25 12.5 C17 13.5 17.75 13.25 18 12.25 L18.5 10.5 L20.25 11 L19.75 13.25 C19 17 16 19.5 11 19.5 H7.5 C4.5 19.5 2.5 17.25 2.5 14 Z'
const FLUKE = 'M19.25 10.75 C17.5 10.5 16.25 9 16.25 7.25 C17.75 7.25 18.75 8 19.25 9 C19.75 7.75 21 7 22.25 7.25 C22 9 20.75 10.5 19.25 10.75 Z'
const BELLY = 'M3 15.5 C6.5 16.75 12 16.75 17.75 14.25 C17 17.5 14.5 19.5 11 19.5 H7.5 C5 19.5 3.25 17.75 3 15.5 Z'
const SPOUT = 'M8.25 8 V5.75 M8.25 5.75 C7.75 4.25 6.25 3.5 4.75 4 M8.25 5.75 C8.75 4.25 10.25 3.5 11.75 4'
export default function render() {
  return [
    ...layer([
      { d: FLUKE, fill: C3, w: A, off: OA },
      { d: BODY, fill: C3, w: A, off: OA },
      { d: BELLY, fill: PAPER, w: A, shadow: false, keyline: false },
    ]),
    ...layer([{ d: SPOUT, w: 3.4, shadow: false, cls: 'wm-s' }]),
    ['path', { d: sh(SPOUT, S, S), fill: 'none', ...line(C3, 1.4), class: 'wm-s' }],
    ['circle', { cx: f(6.25 + S), cy: f(12.75 + S), r: 1, fill: INK, class: 'wm-k' }],
  ]
}
