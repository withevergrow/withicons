// forge/hand/blueprint/chart-funnel.mjs — the drafted funnel chart: three centred bars narrowing downward, with faint construction lines through their corners converging on the outlet, so the taper reads as a funnel and not a lamp (replaces a stepped one-piece outline).
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }

export default function render() {
  return [
    ['path', { d: 'M3 23H21M3 21.7V23.3M21 21.7V23.3', ...con(0.5) }],
    ['path', { d: 'M2.35 23.65L3.65 22.35M20.35 23.65L21.65 22.35', ...tick }],
    // taper lines through the bar corners
    ['path', { d: 'M2.5 2.5L10 19.5M21.5 2.5L14 19.5', ...con(0.4), 'stroke-dasharray': '1.2 1.2' }],
    ['path', { d: 'M12 1V2.5M12 20.5V21', ...con(0.5) }],
    ['path', { d: 'M4.25 3.5H19.75A1.25 1.25 0 0 1 21 4.75V7.25A1.25 1.25 0 0 1 19.75 8.5H4.25A1.25 1.25 0 0 1 3 7.25V4.75A1.25 1.25 0 0 1 4.25 3.5Z', class: 'wm-k' }],
    ['path', { d: 'M7.25 10.5H16.75A1.25 1.25 0 0 1 18 11.75V14.25A1.25 1.25 0 0 1 16.75 15.5H7.25A1.25 1.25 0 0 1 6 14.25V11.75A1.25 1.25 0 0 1 7.25 10.5Z', class: 'wm-k' }],
    ['path', { d: 'M10.25 17.5H13.75A1.25 1.25 0 0 1 15 18.75V19.25A1.25 1.25 0 0 1 13.75 20.5H10.25A1.25 1.25 0 0 1 9 19.25V18.75A1.25 1.25 0 0 1 10.25 17.5Z', class: 'wm-k' }],
  ]
}
