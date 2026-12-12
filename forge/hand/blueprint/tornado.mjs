// forge/hand/blueprint/tornado.mjs — the drafted funnel cloud: one closed silhouette with a wavy cloud base that twists down to a point, three nested section arcs, and debris kicked up at the touchdown (replaces three loose wavy bars that read as stacked lines).
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })

export default function render() {
  return [
    ['path', { d: 'M.9 3.5H2.1M21.9 3.5H23.1M12 .9V2.1', ...con(0.5) }],
    // funnel silhouette: wavy cloud base, twisting sides, sharp tip
    ['path', { d: 'M2.5 4.5Q7.25 2.25 12 4.5T21.5 4.5C21.5 7.5 17.75 8.5 17 11.25C16.25 14 15.5 16.25 12.5 20C11.75 16.75 10.75 15.25 9 13.25C7.25 11.25 2.5 8.25 2.5 4.5Z', class: 'wm-k' }],
    // nested section arcs winding down the funnel
    ['path', { d: 'M5 8.25Q11.25 10.75 18.75 8.5M8.75 12.75Q12.75 14.5 16.6 13', class: 'wm-a' }],
    // debris at the touchdown
    ['path', { d: 'M7.5 22H10.5M14.5 22H17.5', class: 'wm-k' }],
  ]
}
