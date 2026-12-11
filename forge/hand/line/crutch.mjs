// forge/hand/line/crutch.mjs — an underarm crutch leaning slightly: a wide top bar, two rails tapering to one tube,
// a hand grip across the rails and a rubber foot (replaces the stacked bars that read as a pipette or drill).
const f = n => Math.round(n * 100) / 100
// local frame: u runs down the crutch from the top bar, v across it; the crutch leans 18 degrees
const A = 18 * Math.PI / 180, ux = Math.sin(A), uy = Math.cos(A), O = [8.5, 2.5]
const P = (u, v) => `${f(O[0] + u * ux + v * uy)} ${f(O[1] + u * uy - v * ux)}`
export default function render() {
  return [
    ['path', { d: `M${P(0, -3.25)}L${P(0, 3.25)}`, class: 'wm-k' }],
    ['path', { d: `M${P(0, -2.5)}L${P(11.5, 0)}L${P(0, 2.5)}M${P(11.5, 0)}L${P(16.25, 0)}`, class: 'wm-k' }],
    ['path', { d: `M${P(5.75, -2.75)}L${P(5.75, 2.75)}`, class: 'wm-a' }],
    ['path', { d: `M${P(16.25, -1.6)}L${P(18.4, -1.6)}A1.6 1.6 0 0 0 ${P(18.4, 1.6)}L${P(16.25, 1.6)}Z`, class: 'wm-k' }],
  ]
}
