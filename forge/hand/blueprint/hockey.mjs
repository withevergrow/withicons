// forge/hand/blueprint/hockey.mjs — the drafted hockey stick: a long shaft from the top right down to a broad angled blade lying on the ice line, with the puck sitting on the same line beside the blade (replaces a thin hooked stick and a floating puck).
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }

export default function render() {
  return [
    ['path', { d: 'M22.9 2.5V12M22.2 2.5H23.6M22.2 12H23.6', ...con(0.5) }],
    ['path', { d: 'M22.25 2.9L23.55 1.6M22.25 12.4L23.55 11.1', ...tick }],
    // ice line
    ['path', { d: 'M1.5 20.75H22.5', class: 'wm-k' }],
    // shaft and blade
    ['path', { d: 'M18.75 2.25L12.1 15.75'
      + 'M11.5 15.25L12.75 16.25C12.25 18.75 11.25 19.75 9.5 19.75H3.5C2.75 19.75 2.25 19.25 2.25 18.6C2.25 18 2.75 17.5 3.5 17.5H9C10 17.5 10.75 16.75 11.5 15.25Z', class: 'wm-k' }],
    // control ring on the butt end
    ['path', { d: 'M20.1 1.4A.8.8 0 1 0 18.5 1.4A.8.8 0 1 0 20.1 1.4', color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, class: 'wm-k' }],
    // puck on the ice
    ['path', { d: 'M15.75 17.5H20.25C20.95 17.5 21.5 18.05 21.5 18.75C21.5 19.45 20.95 20 20.25 20H15.75C15.05 20 14.5 19.45 14.5 18.75C14.5 18.05 15.05 17.5 15.75 17.5Z', class: 'wm-a' }],
  ]
}
