// forge/hand/blueprint/cricket.mjs — the drafted cricket bat on the diagonal: a narrow taped handle with a knob, sloped shoulders into a wide flat blade with a rounded toe, and a ball with its seam arc at the lower right (replaces a plain rotated capsule).
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }

// drawn upright (handle at the top) and turned 45 degrees clockwise about (12, 12)
const C = Math.SQRT1_2
const r2 = v => Math.round(v * 100) / 100
const P = (x, y) => { const dx = x - 12, dy = y - 12; return `${r2(12 + dx * C - dy * C)} ${r2(12 + dx * C + dy * C)}` }
const path = segs => segs.map(([c, ...rest]) => {
  if (c === 'A') { const [rx, ry, f1, f2, p] = rest; return `A${rx} ${ry} 0 ${f1} ${f2} ${P(...p)}` }
  return c + rest.map(p => P(...p)).join(' ')
}).join('')

export default function render() {
  const blade = path([
    ['M', [11.1, 8]], ['L', [9.5, 9.5]], ['L', [9.5, 19.5]],
    ['A', 2.5, 2.5, 0, 0, [14.5, 19.5]], ['L', [14.5, 9.5]], ['L', [12.9, 8]], ['Z'],
  ])
  const handle = path([
    ['M', [11.1, 8]], ['L', [11.1, 2.75]], ['M', [12.9, 8]], ['L', [12.9, 2.75]],
    ['M', [11.1, 4.5]], ['L', [12.9, 4.5]], ['M', [11.1, 6.25]], ['L', [12.9, 6.25]],
  ])
  const knob = path([['M', [12.9, 2.75]], ['A', 0.9, 0.9, 0, 0, [11.1, 2.75]]])
  return [
    ['path', { d: 'M2.5 23H21.5M2.5 21.7V23.3M21.5 21.7V23.3', ...con(0.5) }],
    ['path', { d: 'M1.85 23.65L3.15 22.35M20.85 23.65L22.15 22.35', ...tick }],
    // bat axis
    ['path', { d: path([['M', [12, 0.5]], ['L', [12, 1.5]], ['M', [12, 22.25]], ['L', [12, 23]]]), ...con(0.5) }],
    ['path', { d: blade + handle + knob, class: 'wm-k' }],
    // ball and seam
    ['path', { d: 'M20.5 17.5A2.75 2.75 0 1 0 15 17.5A2.75 2.75 0 1 0 20.5 17.5ZM16.25 15.75Q18.5 17.5 18.25 20.1', class: 'wm-a' }],
  ]
}
