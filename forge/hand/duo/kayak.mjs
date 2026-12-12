// forge/hand/duo/kayak.mjs: a kayak in profile: a long slim tinted hull with upswept pointed ends, a cockpit rim on the deck and one double-bladed paddle crossing on the diagonal.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const ACC = 'var(--with-duo-accent, currentColor)'
const r2 = (n) => Math.round(n * 100) / 100
const HULL = 'M1.75 12.25 C6 13.75 18 13.75 22.25 12.25 C20 15.75 16.5 17.25 12 17.25 C7.5 17.25 4 15.75 1.75 12.25 Z'
const RIM = 'M8.75 13.1 C9.25 11.75 14.75 11.75 15.25 13.1'
// paddle along unit u through c; blades are ellipses baked with the arc's x-axis rotation
const c = [12, 12.25], ang = -58, u = [Math.cos(ang * Math.PI / 180), Math.sin(ang * Math.PI / 180)]
const at = (t) => [c[0] + u[0] * t, c[1] + u[1] * t]
const pt = (q) => `${r2(q[0])} ${r2(q[1])}`
const blade = (t0, t1) => `M${pt(at(t0))} A${r2((t1 - t0) / 2)} 1.25 ${ang} 0 1 ${pt(at(t1))} A${r2((t1 - t0) / 2)} 1.25 ${ang} 0 1 ${pt(at(t0))} Z`
const BLADES = blade(6.25, 10.25) + ' ' + blade(-10.25, -6.25)
export default function render() {
  return [
    ['path', { d: HULL, ...TONE, class: 'wm-k' }],
    ['path', { d: HULL, class: 'wm-k' }],
    ['path', { d: RIM, class: 'wm-k' }],
    ['path', { d: `M${pt(at(-6.25))} L${pt(at(6.25))}`, stroke: ACC, class: 'wm-a' }],
    ['path', { d: BLADES, fill: 'currentColor', 'stroke-width': 1, class: 'wm-a' }],
  ]
}
