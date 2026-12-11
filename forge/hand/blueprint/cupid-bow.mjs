// forge/hand/blueprint/cupid-bow.mjs — the drafted Cupid's bow: one strung bow arc on the lower left and a single
// fletched arrow crossing it on the 45° diagonal, tipped with a heart (the generated drawing stacked bow, arrow, heart
// and control rings on top of each other, so it merged at 24px). Dimension line under the drawing.
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }
const f = v => Math.round(v * 100) / 100

// heart in local coords (tip at the origin pointing +y), rotated so the tip points along the arrow
function heart(tip, ang) {
  const c = Math.cos(ang), s = Math.sin(ang)
  const P = (x, y) => `${f(tip[0] + x * c - y * s)} ${f(tip[1] + x * s + y * c)}`
  const H = [[-1.75, -1.25, -3.1, -2.4, -3.1, -3.75], [-3.1, -4.85, -2.3, -5.6, -1.5, -5.6], [-0.75, -5.6, -0.15, -4.9, 0, -4],
    [0.15, -4.9, 0.75, -5.6, 1.5, -5.6], [2.3, -5.6, 3.1, -4.85, 3.1, -3.75], [3.1, -2.4, 1.75, -1.25, 0, 0]]
  return `M${P(0, 0)}` + H.map(q => `C${P(q[0], q[1])} ${P(q[2], q[3])} ${P(q[4], q[5])}`).join('') + 'Z'
}

export default function render() {
  // arrow runs on x + y = 24 toward the top right; heart tip at (20.75, 3.25)
  const tip = [20.75, 3.25], ang = -0.75 * Math.PI
  const notch = [f(tip[0] - 4 * Math.SQRT1_2), f(tip[1] + 4 * Math.SQRT1_2)]
  return [
    ['path', { d: 'M2.5 23H21.5M2.5 21.7V23.3M21.5 21.7V23.3', ...con(0.5) }],
    ['path', { d: 'M1.85 23.65L3.15 22.35M20.85 23.65L22.15 22.35', ...tick }],
    // bow: string and limb arc bulging toward the target
    ['path', { d: 'M3 9.5L14.5 21M3 9.5A9 9 0 0 1 14.5 21', class: 'wm-k' }],
    // arrow: shaft, two fletchings, heart head
    ['path', { d: `M4 20L${notch[0]} ${notch[1]}M5.5 18.5V21M5.5 18.5H3M7.75 16.25V18.75M7.75 16.25H5.25`, class: 'wm-a' }],
    ['path', { d: heart(tip, ang), class: 'wm-a' }],
  ]
}
