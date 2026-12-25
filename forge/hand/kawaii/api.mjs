// forge/hand/kawaii/api.mjs: an API block with bold letters and three coloured connector nodes.
const C1 = 'var(--with-kawaii-fill-1, #FF6FA5)'
const C3 = 'var(--with-kawaii-fill-3, #FFD23A)'
const C4 = 'var(--with-kawaii-fill-4, #45D99A)'
const C5 = 'var(--with-kawaii-fill-5, #5AB4FF)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'

export default function render() {
  return [
    ['path', { d: 'M1.15 12A1.75 1.75 0 1 1 4.65 12A1.75 1.75 0 1 1 1.15 12Z', fill: C1, 'fill-opacity': 0.55, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M19.35 8.2A1.75 1.75 0 1 1 22.85 8.2A1.75 1.75 0 1 1 19.35 8.2Z', fill: C3, 'fill-opacity': 0.72, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M19.35 15.8A1.75 1.75 0 1 1 22.85 15.8A1.75 1.75 0 1 1 19.35 15.8Z', fill: C4, 'fill-opacity': 0.55, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M5.2 8Q5.2 5 8.2 5L15.8 5Q18.8 5 18.8 8L18.8 16Q18.8 19 15.8 19L8.2 19Q5.2 19 5.2 16Z', fill: C5, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M7 8V7.8Q7.1 6.8 8.1 6.7', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M4.65 12c.18 0 .37 0 .55 0M18.8 9c.23 0 .47 0 .7 0M18.8 15c.23 0 .47 0 .7 0M5.2 8Q5.2 5 8.2 5L15.8 5Q18.8 5 18.8 8L18.8 16Q18.8 19 15.8 19L8.2 19Q5.2 19 5.2 16Z', 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: 'M1.15 12A1.75 1.75 0 1 1 4.65 12A1.75 1.75 0 1 1 1.15 12ZM19.35 8.2A1.75 1.75 0 1 1 22.85 8.2A1.75 1.75 0 1 1 19.35 8.2ZM19.35 15.8A1.75 1.75 0 1 1 22.85 15.8A1.75 1.75 0 1 1 19.35 15.8Z', 'stroke-width': 1.3, class: 'wm-a' }],
    ['path', { d: 'M7.6 14.6L9.3 9.4L11 14.6M8.2 13H10.4M12.6 14.6V9.4H13.8C15.6 9.4 15.6 12.3 13.8 12.3H12.8M16.6 9.4V14.6', 'stroke-width': 1.15, class: 'wm-k' }],
  ]
}
