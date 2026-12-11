// forge/hand/blueprint/shankh.mjs — the drafted conch on the diagonal: a stepped pointed spire at the upper right with three whorl ridges, a swelling body, and the long open mouth running down its side to the siphon point at the lower left (replaces an indistinct swirl with a ring).
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })

// drawn upright (apex at the top, siphon at the bottom) and turned 45 degrees clockwise about the centre
const C = Math.SQRT1_2
const r2 = v => Math.round(v * 100) / 100
const P = (x, y) => { const dx = x - 12, dy = y - 12; return `${r2(12 + dx * C - dy * C)} ${r2(12 + dx * C + dy * C)}` }
const path = segs => segs.map(([c, ...pts]) => c + pts.map(p => P(...p)).join(' ')).join('')

export default function render() {
  const shell = path([
    ['M', [12, 1]],
    ['L', [13.5, 3.5]], ['L', [14.25, 3.75]], ['L', [15.5, 6]], ['L', [16.25, 6.25]], ['L', [17.25, 8.5]],
    ['C', [19.5, 10.5], [19.5, 14], [17, 17]],
    ['C', [15.5, 18.75], [13.75, 20.5], [12.5, 23]],
    ['C', [10.5, 20.5], [8.5, 18.75], [7, 17]],
    ['C', [4.5, 14], [4.5, 10.5], [6.75, 8.5]],
    ['L', [7.75, 6.25]], ['L', [8.5, 6]], ['L', [9.75, 3.75]], ['L', [10.5, 3.5]], ['Z'],
  ])
  // whorl ridges stepping down the spire
  const ridges = path([
    ['M', [9.75, 3.75]], ['Q', [12, 4.75], [14.25, 3.75]],
    ['M', [7.75, 6.25]], ['Q', [12, 7.75], [16.25, 6.25]],
    ['M', [6.75, 8.5]], ['Q', [12, 10.5], [17.25, 8.5]],
  ])
  // the inner edge of the long open mouth down the right of the body
  const mouth = path([
    ['M', [17.6, 11.25]], ['C', [15, 12.25], [13.75, 16], [12.5, 23]],
  ])
  return [
    ['path', { d: 'M2.5 23H21.5M2.5 21.7V23.3M21.5 21.7V23.3', ...con(0.5) }],
    ['path', { d: 'M1.85 23.65L3.15 22.35M20.85 23.65L22.15 22.35', color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }],
    ['path', { d: shell, class: 'wm-k' }],
    ['path', { d: ridges, class: 'wm-k' }],
    ['path', { d: mouth, class: 'wm-a' }],
  ]
}
