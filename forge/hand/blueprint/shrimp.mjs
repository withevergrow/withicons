// forge/hand/blueprint/shrimp.mjs — the drafted shrimp: a curled C-shaped body tapering from a domed carapace head (eye, two antennae swept back over the top) through five banded segments to a three-lobed fan tail (replaces concentric spiral pieces that read as a snail).
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }
const f = v => Math.round(v * 100) / 100
const R = Math.PI / 180
const C = [10.75, 11.25]
// the body runs from the head (a = A0) backwards round the curl to the tail (a = A1); inner radius fixed, thickness tapers
const A0 = -22, A1 = -232, RI = 3.4
const th = a => 5.6 - 2.9 * (a - A0) / (A1 - A0)
const P = (a, r) => [C[0] + r * Math.cos(a * R), C[1] + r * Math.sin(a * R)]
const s = p => `${f(p[0])} ${f(p[1])}`

export default function render() {
  const N = 30
  let d = ''
  for (let i = 0; i <= N; i++) { const a = A0 + (A1 - A0) * i / N; d += (i ? 'L' : 'M') + s(P(a, RI + th(a))) }
  for (let i = N; i >= 0; i--) { const a = A0 + (A1 - A0) * i / N; d += 'L' + s(P(a, RI)) }
  // domed face from the inner to the outer head point, bulging the way the head faces
  const hi = P(A0, RI), ho = P(A0, RI + th(A0)), fw = [-Math.sin(A0 * R), Math.cos(A0 * R)]
  d += `C${s([hi[0] + 1.9 * fw[0], hi[1] + 1.9 * fw[1]])} ${s([ho[0] + 1.9 * fw[0], ho[1] + 1.9 * fw[1]])} ${s(ho)}Z`
  // segment bands
  for (const a of [-70, -108, -145, -180, -208]) d += `M${s(P(a, RI))}L${s(P(a, RI + th(a)))}`
  // tail fan, pointing on along the curl
  const ti = P(A1, RI), to = P(A1, RI + th(A1)), mx = (ti[0] + to[0]) / 2, my = (ti[1] + to[1]) / 2
  const u = [Math.sin(A1 * R), -Math.cos(A1 * R)], n = [-u[1], u[0]]
  const Q = (a, b) => s([mx + a * u[0] + b * n[0], my + a * u[1] + b * n[1]])
  const fan = `M${Q(0, -1)}L${Q(3.5, -2.9)}Q${Q(4.6, -1.5)} ${Q(4.2, 0)}Q${Q(4.6, 1.5)} ${Q(3.5, 2.9)}L${Q(0, 1)}M${Q(0.4, 0)}L${Q(4.2, 0)}`
  // antennae from the face
  const a1 = P(A0, RI + th(A0) * 0.7), a2 = P(A0, RI + th(A0) * 0.35)
  const ant = `M${s([a1[0] + 1.5 * fw[0], a1[1] + 1.5 * fw[1]])}C21 11.75 22.75 8 21.75 3.25`
    + `M${s([a2[0] + 1.4 * fw[0], a2[1] + 1.4 * fw[1]])}C18.5 15.25 21.75 15.75 22.75 13.25`
  const eye = P(A0 - 11, RI + th(A0) * 0.5)
  return [
    ['path', { d: 'M3 22.2H21M3 21.5V22.8M21 21.5V22.8', ...con(0.5) }],
    ['path', { d: 'M2.35 22.85L3.65 21.55M20.35 22.85L21.65 21.55', ...tick }],
    ['path', { d: d + fan, class: 'wm-k' }],
    ['path', { d: ant, 'stroke-width': 1, class: 'wm-a' }],
    ['circle', { cx: f(eye[0]), cy: f(eye[1]), r: 0.85, fill: 'currentColor', stroke: 'none' }],
  ]
}
