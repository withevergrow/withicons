// forge/hand/blueprint/hot-dog.mjs — the drafted hot dog in side view: a long sausage whose rounded ends stick well out past a split bun (back half above, front half below) with a zigzag mustard line along it (replaces a diagonal pill with a cross that read as a bandage).
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }

export default function render() {
  return [
    ['path', { d: 'M3 22.2H21M3 21.5V22.8M21 21.5V22.8', ...con(0.5) }],
    ['path', { d: 'M2.35 22.85L3.65 21.55M20.35 22.85L21.65 21.55', ...tick }],
    // back half of the bun, showing above the sausage
    ['path', { d: 'M5 9C5 8 5.75 7.25 7 7.25H17C18.25 7.25 19 8 19 9', class: 'wm-k' }],
    // front half of the bun, covering the lower part of the sausage
    ['path', { d: 'M4.25 14H19.75C19.75 15.75 18.75 17.25 16.75 17.25H7.25C5.25 17.25 4.25 15.75 4.25 14Z', class: 'wm-k' }],
    // sausage, its two ends showing past the bun, and the mustard
    ['path', { d: 'M4.25 14H3.75C2.5 14 1.25 13 1.25 11.5C1.25 10 2.5 9 3.75 9H20.25C21.5 9 22.75 10 22.75 11.5C22.75 13 21.5 14 20.25 14H19.75', class: 'wm-a' }],
    ['path', { d: 'M6 12.25L7.4 10.85L8.8 12.25L10.2 10.85L11.6 12.25L13 10.85L14.4 12.25L15.8 10.85L17.2 12.25', 'stroke-width': 1, class: 'wm-a' }],
  ]
}
