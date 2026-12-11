// forge/hand/blueprint/firecracker.mjs — the drafted firecracker: a chunky upright cylinder (ellipse cap, curved base,
// one diagonal paper seam) with a curling wick and a three-ray burst at its lit tip (the earlier drawing was a thin tube with a
// scattered five-ray spray). The open node ring at the wick tip and the dimension line carry the blueprint construction.
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }

export default function render() {
  return [
    ['path', { d: 'M5 23H13M5 21.7V23.3M13 21.7V23.3', ...con(0.5) }],
    ['path', { d: 'M4.35 23.65L5.65 22.35M12.35 23.65L13.65 22.35', ...tick }],
    // tube: cap ellipse, sides, base, seam
    ['path', { d: 'M13 11.5A4 1.5 0 1 1 5 11.5A4 1.5 0 1 1 13 11.5ZM5 11.5V19.5A4 1.5 0 0 0 13 19.5V11.5M5 18C8 17.5 10.75 15.75 13 13.25', class: 'wm-k' }],
    // wick
    ['path', { d: 'M9 11.5C9 9.25 10.25 7.5 12.75 7', 'stroke-linecap': 'round', class: 'wm-a' }],
    // three-ray burst around the lit tip
    ['path', { d: 'M14.5 4.75V2.25M16.25 6.25L18.1 4.4M17.25 8.25H19.75', class: 'wm-a' }],
    ['circle', { cx: 14, cy: 6.75, r: 0.8, color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, class: 'wm-a' }],
  ]
}
