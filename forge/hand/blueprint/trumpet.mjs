// forge/hand/blueprint/trumpet.mjs — the drafted trumpet in side view: mouthpiece and lead pipe into a flared bell, one rounded tuning loop underneath, and three valves standing as clear vertical posts with round finger buttons (replaces a run-together cluster of bars).
const ACCENT = 'var(--with-accent, currentColor)'
const con = op => ({ color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.45, 'stroke-opacity': op, class: 'wm-deco' })
const tick = { color: ACCENT, stroke: 'currentColor', 'stroke-width': 0.5, 'stroke-opacity': 0.75, class: 'wm-deco' }

export default function render() {
  return [
    ['path', { d: 'M2 21.2H21.5M2 20.5V21.8M21.5 20.5V21.8', ...con(0.5) }],
    ['path', { d: 'M1.35 21.85L2.65 20.55M20.85 21.85L22.15 20.55', ...tick }],
    // bell flare
    ['path', { d: 'M13.5 10.5C17 10.5 20 8.25 21.5 5.25V15.75C20 12.75 17 10.5 13.5 10.5Z', class: 'wm-k' }],
    // lead pipe and the tuning loop under the valves
    ['path', { d: 'M3.25 10.5H13.5M4.25 10.5V13.25A2.25 2.25 0 0 0 6.5 15.5H13.75A2.5 2.5 0 0 0 16.25 13V11.4', class: 'wm-k' }],
    // mouthpiece
    ['path', { d: 'M2 9.25V11.75', class: 'wm-a' }],
    // valves and finger buttons
    ['path', { d: 'M6.75 7V15.5M9.75 7V15.5M12.75 7V15.5', class: 'wm-a' }],
    ['path', { d: 'M7.65 5.25A.9.9 0 1 0 5.85 5.25A.9.9 0 1 0 7.65 5.25ZM10.65 5.25A.9.9 0 1 0 8.85 5.25A.9.9 0 1 0 10.65 5.25ZM13.65 5.25A.9.9 0 1 0 11.85 5.25A.9.9 0 1 0 13.65 5.25Z', fill: 'currentColor', stroke: 'none', class: 'wm-a' }],
  ]
}
