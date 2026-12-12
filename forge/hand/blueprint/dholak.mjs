// forge/hand/blueprint/dholak.mjs — the drafted dholak: a side-on barrel with a full left head, and three V's of lighter cord lacing between them (replaces dense crossing zigzags and tension nodes that went muddy at 24px).
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }

export default function render() {
  return [
    ['path', { d: 'M3 21.5H21M3 20.2V22.8M21 20.2V22.8', ...con(0.5) }],
    ['path', { d: 'M2.35 22.15L3.65 20.85M20.35 22.15L21.65 20.85', ...tick }],
    ['path', { d: 'M.5 12H1.25M22.75 12H23.5', ...con(0.5) }],
    // barrel: left head, slightly bulging shell, right end
    ['path', { d: 'M4.75 7C9.5 6 15 6 20 7C21.75 8.5 21.75 15.5 20 17C15 18 9.5 18 4.75 17M6.75 12A2 5 0 1 1 2.75 12A2 5 0 1 1 6.75 12Z', class: 'wm-k' }],
    // lacing: three V's
    ['path', { d: 'M7.75 6.55L9.75 17.45L11.75 6.3L13.75 17.7L15.75 6.3L17.75 17.45L19.5 6.85', 'stroke-width': 0.85, class: 'wm-a' }],
  ]
}
