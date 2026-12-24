// forge/hand/kawaii/brain-circuit.mjs: a pink half brain with soft folds joined to three circuit traces ending in coloured nodes.
const C1 = 'var(--with-kawaii-fill-1, #FF6FA5)'
const C3 = 'var(--with-kawaii-fill-3, #FFD23A)'
const C5 = 'var(--with-kawaii-fill-5, #5AB4FF)'
const C4 = 'var(--with-kawaii-fill-4, #45D99A)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'

export default function render() {
  return [
    ['path', { d: 'M12.6 4.4V19.6C12.6 21 11.4 21.9 10 21.8C8.2 21.8 7 20.8 6.6 19.4C4.4 19.4 2.9 17.8 3.1 15.7C1.8 14.8 1.3 13.4 1.7 12C1.3 10.4 2 9 3.2 8.3C3 6.2 4.4 4.7 6.6 4.6C7 3.2 8.2 2.2 10 2.2C11.4 2.1 12.6 3 12.6 4.4Z', fill: C1, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M17.2 3.9A2 2 0 1 1 21.2 3.9A2 2 0 1 1 17.2 3.9Z', fill: C3, 'fill-opacity': 0.72, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M18.2 12A2 2 0 1 1 22.2 12A2 2 0 1 1 18.2 12Z', fill: C5, 'fill-opacity': 0.55, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M17.2 20.1A2 2 0 1 1 21.2 20.1A2 2 0 1 1 17.2 20.1Z', fill: C4, 'fill-opacity': 0.55, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M4.6 7.2Q4.9 6.2 5.8 6', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M12.6 7.2h2.8l2.15-2.15M12.6 12h5.4M12.6 16.8h2.8l2.15 2.15', 'stroke-width': 1.4, class: 'wm-k' }],
    ['path', { d: 'M12.6 4.4V19.6C12.6 21 11.4 21.9 10 21.8C8.2 21.8 7 20.8 6.6 19.4C4.4 19.4 2.9 17.8 3.1 15.7C1.8 14.8 1.3 13.4 1.7 12C1.3 10.4 2 9 3.2 8.3C3 6.2 4.4 4.7 6.6 4.6C7 3.2 8.2 2.2 10 2.2C11.4 2.1 12.6 3 12.6 4.4Z', 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: 'M6.8 4.8C6.8 6.2 7.8 7.2 9.2 7.2M3.4 8.4C4.4 8 5.8 8.4 6.2 9.6M12.4 11.2C10.6 11.2 9.4 12 9.2 13.6M3.4 15.6C4.4 15.8 5.8 15.2 6 13.8M6.8 19.2C7 17.6 8 16.8 9.4 16.8', 'stroke-width': 1.1, class: 'wm-k' }],
    ['path', { d: 'M17.2 3.9A2 2 0 1 1 21.2 3.9A2 2 0 1 1 17.2 3.9ZM18.2 12A2 2 0 1 1 22.2 12A2 2 0 1 1 18.2 12ZM17.2 20.1A2 2 0 1 1 21.2 20.1A2 2 0 1 1 17.2 20.1Z', 'stroke-width': 1.3, class: 'wm-a' }],
  ]
}
