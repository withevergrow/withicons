// forge/hand/blueprint/kayak.mjs — the drafted kayak seen from above: a long slim pointed hull with an oval cockpit ring, and a double paddle laid across the cockpit with a flat oval blade at each end clear of the hull (replaces a lens with a muddy paddle crossing).
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const f = v => Math.round(v * 100) / 100
const C = [12, 13], A = 50 * Math.PI / 180, U = [Math.cos(A), Math.sin(A)]
const P = t => `${f(C[0] + t * U[0])} ${f(C[1] + t * U[1])}`
const blade = (t0, t1) => `M${P(t0)}A2.3 1.3 50 1 1 ${P(t1)}A2.3 1.3 50 1 1 ${P(t0)}Z`

export default function render() {
  return [
    // centre line of the hull, run out past both ends
    ['path', { d: 'M.25 13H1M23 13H23.75', ...con(0.5) }],
    // hull and cockpit
    ['path', { d: 'M1.5 13C5.5 10.75 9 10.25 12 10.25C15 10.25 18.5 10.75 22.5 13C18.5 15.25 15 15.75 12 15.75C9 15.75 5.5 15.25 1.5 13Z'
      + 'M15 13C15 13.75 13.75 14.1 12 14.1C10.25 14.1 9 13.75 9 13C9 12.25 10.25 11.9 12 11.9C13.75 11.9 15 12.25 15 13Z', class: 'wm-k' }],
    // paddle: shaft and two blades
    ['path', { d: `M${P(-6.6)}L${P(6.6)}` + blade(-11.2, -6.6) + blade(6.6, 11.2), class: 'wm-a' }],
  ]
}
