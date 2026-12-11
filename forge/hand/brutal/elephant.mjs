// forge/hand/brutal/elephant.mjs — a side-on brutal elephant facing right: a round yellow head with a big pink ear over
// the neck, a curved trunk hanging down and flicking forward, a paper tusk and an ink eye, on a yellow body with two
// blocky legs. Replaces the generated drawing, whose head, trunk and ear fused into a hooded blob.
// House recipe: one ink weight, flat fills, hard ink shadow down-right, paper keyline for dark pages.
// Roles: body c1, ear c2, tusk shine, ink. Motion: the whole animal rocks (wm-k), shadow wm-shadow.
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
// body and two blocky legs in one silhouette, the belly arch between the legs
const BODY = 'M2.5 12.5 C2.5 9 5 7 8.5 7 H13 V20 H9.5 V17 H6.75 V20 H3.5 A1 1 0 0 1 2.5 19 Z'
const HEAD = disc(14.75, 9.25, 4.75)
const TRUNK = 'M16 12.25 C18.75 12 20.25 13.25 20.25 15.75 V18 C20.25 18.5 20.6 18.8 21.1 18.7 L21.35 20.6 C19.1 21.3 17 20.2 17 18 V16.25 C17 15.5 16.5 15 15.75 15 Z'
const EAR = 'M12.75 5.75 C10.25 5.75 8.75 7.75 9 10.75 C9.25 13.5 11.25 15 13.25 14.25 C14.5 13.75 14.75 12 14.5 9.75 C14.25 7.5 14 5.75 12.75 5.75 Z'
const TUSK = 'M14.75 13.25 C14.75 16.25 16.75 18 20 17.75 L19.75 15.25 C18 15.25 17.25 14.5 17 13 Z'
export default function render() {
  return [
    ...layer([
      { d: BODY, fill: C1, w: A, off: OA }, { d: HEAD, fill: C1, w: A, off: OA },
      { d: TRUNK, fill: C1, w: A, off: OA },
      { d: TUSK, fill: PAPER, w: 1.2, shadow: false },
      { d: EAR, fill: C2, w: A, shadow: false },
    ]),
    ['circle', { cx: f(16.4 + S), cy: f(8.1 + S), r: 0.95, fill: INK, class: 'wm-k' }],
  ]
}
