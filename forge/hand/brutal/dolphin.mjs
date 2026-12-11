// forge/hand/brutal/dolphin.mjs — a brutal dolphin arching through a leap to the right: a blue body with a cream belly, a
// big dorsal fin, a short beak, an ink eye and a tail fluke at the low left.
// Replaces the generated drawing, a single dark silhouette with almost no colour.
// House recipe: one ink weight, flat fills, hard ink shadow down-right, paper keyline for dark pages.
// Roles: body c3, belly shine, ink. Motion: the whole dolphin rocks (wm-k), shadow wm-shadow.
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
const A = 1.5, OA = 0.9
const BODY = 'M22 12.5 L19.75 11.25 C19.5 8 17.25 6 14.5 6 C10 6 6.25 9 4.5 13.5 L6 16.25 C8 14.5 10.75 13.75 13.5 14.25 C16 14.75 18.25 14.25 19.75 13 Z'
const BELLY = 'M6 16.25 C8 14.5 10.75 13.75 13.5 14.25 C16 14.75 18.25 14.25 19.75 13 C18 12 16 11.5 13.25 11.25 C9.75 11 7.25 12.75 5.25 15.5 Z'
const DORSAL = 'M8.75 8 C8.75 5.75 9.75 3.75 12 3 C11.5 4.25 11.75 5.5 12.5 6.5 Z'
const FLUKE = 'M5.5 14 C3.75 12.75 1.75 13 1.25 14.5 C2.25 15.75 3.5 16.25 4.5 16 C4 17.25 4.25 18.75 5.25 19.75 C6.75 18.5 7.5 16.75 6.75 15.25 Z'
export default function render() {
  return [
    ...layer([
      { d: FLUKE, fill: C3, w: A, shadow: false },
      { d: DORSAL, fill: C3, w: A, off: OA },
      { d: BODY, fill: C3, w: A, off: OA },
      { d: BELLY, fill: PAPER, ink: false, shadow: false, keyline: false },
      { d: BODY, w: A, shadow: false, keyline: false },
    ]),
    ['circle', { cx: f(17 + S), cy: f(9 + S), r: 0.9, fill: INK, class: 'wm-k' }],
  ]
}
