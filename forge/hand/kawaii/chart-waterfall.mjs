// forge/hand/kawaii/chart-waterfall.mjs: a waterfall chart: floating bars stepping up and down, joined by thin links.
export default function render() {
  return [
    ['path', { d: 'M2.6 2.6V19.4Q2.6 21.4 4.6 21.4H22', 'stroke-width': 1.8, class: 'wm-k' }],
    ['path', { d: 'M7.79 11.8h2.21M12.32 5.2h1.89M16.99 11.2h2.18', 'stroke-width': 1, class: 'wm-k' }],
    ['path', { d: 'M6 11.2H6.8A1 1 0 0 1 7.8 12.2V17.2A1 1 0 0 1 6.8 18.2H6A1 1 0 0 1 5 17.2V12.2A1 1 0 0 1 6 11.2Z', fill: 'var(--with-kawaii-fill-5, #5AB4FF)', 'fill-opacity': 0.55, 'stroke-width': 1.3, class: 'wm-k' }],
    ['path', { d: 'M10.6 4.6H11.4A1 1 0 0 1 12.4 5.6V11A1 1 0 0 1 11.4 12H10.6A1 1 0 0 1 9.6 11V5.6A1 1 0 0 1 10.6 4.6Z', fill: 'var(--with-kawaii-fill-4, #45D99A)', 'fill-opacity': 0.55, 'stroke-width': 1.3, class: 'wm-k' }],
    ['path', { d: 'M15.2 4.6H16A1 1 0 0 1 17 5.6V10.8A1 1 0 0 1 16 11.8H15.2A1 1 0 0 1 14.2 10.8V5.6A1 1 0 0 1 15.2 4.6Z', fill: 'var(--with-kawaii-fill-1, #FF4F5E)', 'fill-opacity': 0.72, 'stroke-width': 1.3, class: 'wm-k' }],
    ['path', { d: 'M19.8 11H20.6A1 1 0 0 1 21.6 12V17.2A1 1 0 0 1 20.6 18.2H19.8A1 1 0 0 1 18.8 17.2V12A1 1 0 0 1 19.8 11Z', fill: 'var(--with-kawaii-fill-3, #FFD23A)', 'fill-opacity': 0.72, 'stroke-width': 1.3, class: 'wm-k' }],
  ]
}
