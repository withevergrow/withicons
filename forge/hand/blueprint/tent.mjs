// forge/hand/blueprint/tent.mjs — the drafted tent: one A-frame on a ground line with a triangular door under the apex
// (the generated drawing crossed two pole triangles and hung control rings on the apex, so the door was lost); the
// blueprint construction is the chain-dash symmetry axis above the apex and the dimension line under the ground.
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }

export default function render() {
  return [
    ['path', { d: 'M3 23H21M3 21.7V23.3M21 21.7V23.3', ...con(0.5) }],
    ['path', { d: 'M2.35 23.65L3.65 22.35M20.35 23.65L21.65 22.35', ...tick }],
    // symmetry axis, chain dash above the apex
    ['path', { d: 'M12 .75V1.5M12 2.2V2.6', ...con(0.5) }],
    // canvas: A-frame and ground line
    ['path', { d: 'M3.5 20L12 4.25L20.5 20M1.75 20H22.25', class: 'wm-k' }],
    // door
    ['path', { d: 'M8.75 20L12 13.25L15.25 20', class: 'wm-a' }],
  ]
}
