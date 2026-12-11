// forge/hand/blueprint/tickets-plane.mjs — the drafted plane ticket: one wide ticket with round notches at the tear line, a dotted perforation down to a stub, and a clean airliner silhouette flying right on the main part (replaces two crowded tickets and a stubby plane).
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }

export default function render() {
  return [
    ['path', { d: 'M2 21.5H22M2 20.8V22.1M22 20.8V22.1', ...con(0.5) }],
    ['path', { d: 'M1.35 22.15L2.65 20.85M21.35 22.15L22.65 20.85', ...tick }],
    // ticket with notches at the tear line
    ['path', { d: 'M3.5 5H14.5A1.75 1.75 0 0 0 18 5H20.5A1.5 1.5 0 0 1 22 6.5V16.5A1.5 1.5 0 0 1 20.5 18H18A1.75 1.75 0 0 0 14.5 18H3.5A1.5 1.5 0 0 1 2 16.5V6.5A1.5 1.5 0 0 1 3.5 5Z', class: 'wm-k' }],
    // perforation
    ['path', { d: 'M16.25 9V9M16.25 11.5V11.5M16.25 14V14', class: 'wm-k' }],
    // airliner, nose to the right
    ['path', { d: 'M13 11.5C13 11 12.5 10.75 11.75 10.75H10.5L8 7.25H6.75L8.25 10.75H6L5 9.25H4.25L4.75 11.5L4.25 13.75H5L6 12.25H8.25L6.75 15.75H8L10.5 12.25H11.75C12.5 12.25 13 12 13 11.5Z', class: 'wm-s' }],
  ]
}
