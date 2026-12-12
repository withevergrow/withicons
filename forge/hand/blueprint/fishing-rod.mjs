// forge/hand/blueprint/fishing-rod.mjs — the drafted fishing rod: a diagonal rod with a cork grip and a reel, the line
// falling from the tip to a float and on down to a barbed hook (the generated drawing left the hook floating loose and
// the line unclear). The line, float and hook are the moving part.
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })

export default function render() {
  return [
    ['path', { d: 'M2.5 23H21M2.5 22.35V23.65M21 22.35V23.65', ...con(0.5) }],
    // rod with a cork grip, reel on its underside
    ['path', { d: 'M2.75 21.25L19.5 3.5', class: 'wm-k' }],
    ['path', { d: 'M3 21L5.5 18.35', 'stroke-width': 2.25, 'stroke-linecap': 'butt', class: 'wm-k' }],
    ['circle', { cx: 9.25, cy: 16.25, r: 1.75, class: 'wm-k' }],
    ['path', { d: 'M8.5 14.75L9 14.25', class: 'wm-k' }],
    // line, float, hook
    ['path', { d: 'M19.5 3.5C20.5 5 20.25 7 19.5 9M19.5 13.25V15.5M19.5 15.5V19A1.75 1.75 0 0 1 16 19V17.75L17 18.5', class: 'wm-a' }],
    ['ellipse', { cx: 19.5, cy: 11.15, rx: 1.25, ry: 2.1, class: 'wm-a' }],
    ['path', { d: 'M18.25 11.15H20.75', 'stroke-width': 0.75, class: 'wm-a' }],
    ['path', { d: 'M20.3 3.5A.8.8 0 1 0 18.7 3.5A.8.8 0 1 0 20.3 3.5', color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, class: 'wm-deco' }],
  ]
}
