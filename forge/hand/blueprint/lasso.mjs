// forge/hand/blueprint/lasso.mjs — the drafted lasso: a closed freehand loop with the rope tail crossing it at the knot and trailing down, and a separate pointer arrow at the lower right sweeping it out (replaces an open loop tangled with the cursor).
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const ring = (x, y) => `M${x + 0.8} ${y}A.8.8 0 1 0 ${x - 0.8} ${y}A.8.8 0 1 0 ${x + 0.8} ${y}`

export default function render() {
  return [
    ['path', { d: 'M12 .5V1.5M.5 8H1.5M22.5 8H23.5', ...con(0.5) }],
    // closed freehand loop
    ['path', { d: 'M6.25 12.25C3.5 11 2.5 8.75 3.25 6.5C4.25 3.5 9 2 13.5 2.75C18.5 3.5 21.75 6 21 9C20.25 12 15.5 13.75 11 13.5C9.25 13.4 7.75 13 6.25 12.25Z', class: 'wm-k' }],
    // rope tail from the knot
    ['path', { d: 'M8 10.5C6.75 11.75 6 13 6.25 14.75C6.5 16.75 4.75 18.25 5 21.5', class: 'wm-k' }],
    ['path', { d: ring(6.25, 12.25), color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, class: 'wm-k' }],
    // pointer, clear of the loop
    ['path', { d: 'M13.5 15.75L20.75 18.75L17.5 19.75L16.25 22.75Z', class: 'wm-a' }],
  ]
}
