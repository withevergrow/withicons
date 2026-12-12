// forge/hand/blueprint/megaphone-off.mjs — the drafted megaphone (rounded mouthpiece block, a straight flared cone to a
// tall flat bell rim, a grip under the block), whole except where one diagonal slash crosses the cone top and the rim;
// the generated drawing chopped it into a loose bell, a handle blob and stray bars.
const ACCENT = 'var(--with-accent, currentColor)'
const con = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': 0.5, class: 'wm-deco' }
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }

export default function render() {
  return [
    ['path', { d: 'M2.5 23H16.5M2.5 21.7V23.3M16.5 21.7V23.3', ...con }],
    ['path', { d: 'M1.85 23.65L3.15 22.35M15.85 23.65L17.15 22.35', ...tick }],
    // mouthpiece block, cone and bell rim, opened where the slash crosses
    ['path', { d: 'M7 10H4A1.5 1.5 0 0 0 2.5 11.5V14.5A1.5 1.5 0 0 0 4 16H7L16.5 20.75V19.34M16.5 13.67V4.5L10.7 7.86', class: 'wm-k' }],
    // grip
    ['path', { d: 'M4.5 16V19A1.25 1.25 0 0 0 5.75 20.25H6.25A1.25 1.25 0 0 0 7.5 19V16.25', class: 'wm-k' }],
    // seam between block and cone
    ['path', { d: 'M7 10V16', class: 'wm-a' }],
    ['path', { d: 'M3.5 3.5L20.5 20.5', class: 'wm-s' }],
  ]
}
