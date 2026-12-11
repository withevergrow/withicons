// forge/hand/blueprint/spy.mjs — the drafted spy: a fedora with a pinched crown and wide brim, round glasses under it
// and the turned-up collar of a trench coat across the shoulders, so the figure reads as an incognito agent and not as
// a pair of sunglasses (the generated drawing was hat and glasses only, with floating control rings).
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }

export default function render() {
  return [
    // symmetry axis, chain dash above the crown
    ['path', { d: 'M12 .5V1.25M12 1.95V2.35', ...con(0.5) }],
    // hat: pinched crown and brim
    ['path', { d: 'M7.25 8L8.25 4.5C8.5 3.6 9.25 3.35 10 3.7L12 4.6L14 3.7C14.75 3.35 15.5 3.6 15.75 4.5L16.75 8M3 8.5C6 7.5 18 7.5 21 8.5', class: 'wm-k' }],
    // glasses
    ['path', { d: 'M11 12A2.25 2.25 0 1 1 6.5 12A2.25 2.25 0 1 1 11 12ZM17.5 12A2.25 2.25 0 1 1 13 12A2.25 2.25 0 1 1 17.5 12ZM11 11.75C11.5 11.25 12.5 11.25 13 11.75', class: 'wm-a' }],
    // trench coat: shoulders and turned-up collar
    ['path', { d: 'M2.5 21.5C2.5 19 4 17.5 7 16.75L9 16L12 21L15 16L17 16.75C20 17.5 21.5 19 21.5 21.5M9 16L8.25 18.75L10 19M15 16L15.75 18.75L14 19', class: 'wm-k' }],
  ]
}
