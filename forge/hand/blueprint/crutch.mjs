// forge/hand/blueprint/crutch.mjs — the drafted forearm crutch, leaning: a rubber tip at the foot, a straight shaft, a hand grip jutting out at two-thirds height and an open arm cuff at the top (replaces a T over a stem that read as a lamp or a tap).
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }
const f = v => Math.round(v * 100) / 100
// local frame: s up the shaft from the foot T, t across it (to the right)
const T = [7, 21.5], L = Math.hypot(5, 11), U = [5 / L, -11 / L], N = [11 / L, 5 / L]
const P = (s, t = 0) => `${f(T[0] + s * U[0] + t * N[0])} ${f(T[1] + s * U[1] + t * N[1])}`
const ang = d => d * Math.PI / 180

export default function render() {
  const cs = 18.75, r = 2.6, c = [T[0] + cs * U[0], T[1] + cs * U[1]]
  const cp = a => `${f(c[0] + r * Math.cos(ang(a)))} ${f(c[1] + r * Math.sin(ang(a)))}`
  const j = [T[0] + 12.25 * U[0], T[1] + 12.25 * U[1]]          // grip junction
  const gy0 = f(j[1] - 1), gy1 = f(j[1] + 1), gx0 = f(j[0] - 5.5), gx1 = f(j[0])
  const sLo = (T[1] - (j[1] + 1)) / 11 * L - 0.8, sHi = (T[1] - (j[1] - 1)) / 11 * L + 0.8
  return [
    ['path', { d: 'M21 1.5V21.5M20.3 1.5H21.7M20.3 21.5H21.7', ...con(0.5) }],
    ['path', { d: 'M20.35 1.9L21.65 .6M20.35 21.9L21.65 20.6', ...tick }],
    ['path', { d: 'M2 21.5H13', ...con(0.5) }],
    // rubber tip
    ['path', { d: `M${P(3, -1.2)}L${P(1, -1.2)}A1 1 0 0 0 ${P(0, -0.2)}L${P(0, 0.2)}A1 1 0 0 0 ${P(1, 1.2)}L${P(3, 1.2)}Z`, class: 'wm-k' }],
    // shaft, broken where it passes behind the grip, running up to the cuff
    ['path', { d: `M${P(3)}L${P(sLo)}M${P(sHi)}L${P(cs - r)}`, class: 'wm-k' }],
    // hand grip
    ['path', { d: `M${gx0 + 1} ${gy0}H${gx1}A1 1 0 0 1 ${gx1} ${gy1}H${gx0 + 1}A1 1 0 0 1 ${gx0 + 1} ${gy0}Z`, class: 'wm-k' }],
    // open arm cuff
    ['path', { d: `M${cp(-100)}A${r} ${r} 0 1 1 ${cp(114.5)}`, class: 'wm-k' }],
  ]
}
