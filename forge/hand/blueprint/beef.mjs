// forge/hand/blueprint/beef.mjs — the drafted steak: a kidney-shaped cut with a fat rim running inside its outer edge, a round bone near the narrow end and one marbling stroke (replaces a shapeless egg-like blob).
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }

export default function render() {
  return [
    ['path', { d: 'M2.5 22H21.5M2.5 20.7V22.3M21.5 20.7V22.3', ...con(0.5) }],
    ['path', { d: 'M1.85 22.65L3.15 21.35M20.85 22.65L22.15 21.35', ...tick }],
    // kidney-shaped cut, dipped at the top
    ['path', { d: 'M2.75 10C2.75 6 6 3.75 9.75 4.5C11.75 4.9 12.75 6 15 5.5C18.75 4.5 21.5 7 21.25 10.75C21 15 17 18.75 11.5 19.25C6 19.75 2.75 15.25 2.75 10Z', class: 'wm-k' }],
    // fat rim inside the outer edge
    ['path', { d: 'M15.25 7.4C17.9 6.75 19.5 8.5 19.4 11C19.25 14 16.25 17 11.5 17.4C9.5 17.6 7.75 17 6.5 15.75', class: 'wm-a' }],
    ['path', { d: 'M11.5 12.5C12.75 11.5 14 12.5 15.5 11.5', 'stroke-width': 1, class: 'wm-a' }],
    // bone
    ['path', { d: 'M9.25 10A2 2 0 1 0 5.25 10A2 2 0 1 0 9.25 10Z', class: 'wm-k' }],
  ]
}
