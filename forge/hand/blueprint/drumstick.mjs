// forge/hand/blueprint/drumstick.mjs — the drafted chicken drumstick: one closed outline running from a full round piece
// of meat at the top right down a narrow bone stem to a two-lobed knob at the bottom left, so meat and bone are one
// object (the generated drawing had a thin meat piece and a separate pair of bone loops). A short shine arc on the meat and
// the dimension line carry the blueprint construction.
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }
const f = v => Math.round(v * 100) / 100

// local frame: s runs along the bone from the knob end O toward the meat, t across it
const O = [4.25, 19.75], A = [Math.SQRT1_2, -Math.SQRT1_2], N = [Math.SQRT1_2, Math.SQRT1_2]
const P = (s, t) => `${f(O[0] + s * A[0] + t * N[0])} ${f(O[1] + s * A[1] + t * N[1])}`

export default function render() {
  const R = 5.25, th = 115 * Math.PI / 180
  const ps = 16 + R * Math.cos(th), pt = R * Math.sin(th)       // where the neck curve meets the round
  const ts = Math.sin(th), tt = -Math.cos(th)                    // tangent there
  const kn = 1.6 + Math.sqrt(1.45 ** 2 - 0.35 ** 2), cu = 1.6 - Math.sqrt(1.45 ** 2 - 1.25 ** 2)
  const d = `M${P(kn, -0.9)}L${P(8, -0.9)}C${P(10, -1.2)} ${P(ps - 2 * ts, -pt + 2 * tt)} ${P(ps, -pt)}`
    + `A${R} ${R} 0 1 1 ${P(ps, pt)}C${P(ps - 2 * ts, pt - 2 * tt)} ${P(10, 1.2)} ${P(8, 0.9)}L${P(kn, 0.9)}`
    + `A1.45 1.45 0 1 1 ${P(cu, 0)}A1.45 1.45 0 1 1 ${P(kn, -0.9)}Z`
  const c = [O[0] + 16 * A[0], O[1] + 16 * A[1]]
  return [
    ['path', { d: 'M3 23H21M3 21.7V23.3M21 21.7V23.3', ...con(0.5) }],
    ['path', { d: 'M2.35 23.65L3.65 22.35M20.35 23.65L21.65 22.35', ...tick }],
    
    ['path', { d, class: 'wm-k' }],
    ['path', { d: `M${f(c[0] - 0.5)} ${f(c[1] - 3.2)}A3.25 3.25 0 0 1 ${f(c[0] + 3.2)} ${f(c[1] + 0.5)}`, 'stroke-linecap': 'round', class: 'wm-shine' }],
  ]
}
