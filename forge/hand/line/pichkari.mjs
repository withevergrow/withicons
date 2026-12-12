// forge/hand/line/pichkari.mjs — a Holi pichkari tilted upward: a long rounded barrel, a plunger rod with a ring grip, a
// tapered nozzle and a stream of colour droplets arcing out of it; replaces the thin drawing that read as a syringe.
const f = n => Math.round(n * 100) / 100
const a = 35 * Math.PI / 180, O = [7.25, 16.25], E = [Math.cos(a), -Math.sin(a)], N = [Math.sin(a), Math.cos(a)]
const P = (u, v) => [O[0] + E[0] * u + N[0] * v, O[1] + E[1] * u + N[1] * v]
const pt = p => `${f(p[0])} ${f(p[1])}`
const r2 = (u, v) => pt(P(u, v))
export default function render() {
  const rr = 1.25, L = 9.5, H = 2.5
  const barrel = `M${r2(rr, -H)}L${r2(L - rr, -H)}A${rr} ${rr} 0 0 1 ${r2(L, -H + rr)}L${r2(L, H - rr)}A${rr} ${rr} 0 0 1 ${r2(L - rr, H)}L${r2(rr, H)}A${rr} ${rr} 0 0 1 ${r2(0, H - rr)}L${r2(0, -H + rr)}A${rr} ${rr} 0 0 1 ${r2(rr, -H)}Z`
  const g = P(-4, 0)
  return [
    ['path', { d: barrel }],
    ['path', { d: `M${r2(L, -1.25)}L${r2(L + 3, -0.4)}L${r2(L + 3, 0.4)}L${r2(L, 1.25)}` }],
    ['path', { d: `M${r2(0, 0)}L${r2(-2.5, 0)}`, class: 'wm-a' }],
    ['circle', { cx: f(g[0]), cy: f(g[1]), r: 1.5, class: 'wm-a' }],
    ['path', { d: 'M18.5 7.25C19.25 5.25 20.75 4.25 22 4.75', class: 'wm-s' }],
    ['circle', { cx: 21.25, cy: 8.5, r: 1, fill: 'currentColor', stroke: 'none', class: 'wm-s' }],
    ['circle', { cx: 20, cy: 11.5, r: 1, fill: 'currentColor', stroke: 'none', class: 'wm-s' }],
  ]
}
