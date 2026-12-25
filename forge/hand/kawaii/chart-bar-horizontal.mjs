// forge/hand/kawaii/chart-bar-horizontal.mjs: a horizontal bar chart: sky, pink and lemon bars of different lengths on an ink axis.
export default function render() {
  return [
    ['path', { d: 'M7.5 2.6H14.3A1.3 1.3 0 0 1 15.600000000000001 3.9000000000000004V5.2A1.3 1.3 0 0 1 14.3 6.5H7.5A1.3 1.3 0 0 1 6.2 5.2V3.9000000000000004A1.3 1.3 0 0 1 7.5 2.6Z', fill: 'var(--with-kawaii-fill-5, #5AB4FF)', 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M7.5 8H19.5A1.3 1.3 0 0 1 20.8 9.3V10.6A1.3 1.3 0 0 1 19.5 11.9H7.5A1.3 1.3 0 0 1 6.2 10.6V9.3A1.3 1.3 0 0 1 7.5 8Z', fill: 'var(--with-kawaii-fill-1, #FF6FA5)', 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M7.5 13.4H10.899999999999999A1.3 1.3 0 0 1 12.2 14.700000000000001V16A1.3 1.3 0 0 1 10.899999999999999 17.3H7.5A1.3 1.3 0 0 1 6.2 16V14.700000000000001A1.3 1.3 0 0 1 7.5 13.4Z', fill: 'var(--with-kawaii-fill-3, #FFD23A)', 'fill-opacity': 0.72, stroke: 'none' }],
    ['path', { d: 'M3.4 3.2V18.2C3.4 19.8 4.2 20.6 5.8 20.6H21', 'stroke-width': 1.55, class: 'wm-a' }],
    ['path', { d: 'M7.5 2.6H14.3A1.3 1.3 0 0 1 15.600000000000001 3.9000000000000004V5.2A1.3 1.3 0 0 1 14.3 6.5H7.5A1.3 1.3 0 0 1 6.2 5.2V3.9000000000000004A1.3 1.3 0 0 1 7.5 2.6ZM7.5 8H19.5A1.3 1.3 0 0 1 20.8 9.3V10.6A1.3 1.3 0 0 1 19.5 11.9H7.5A1.3 1.3 0 0 1 6.2 10.6V9.3A1.3 1.3 0 0 1 7.5 8ZM7.5 13.4H10.899999999999999A1.3 1.3 0 0 1 12.2 14.700000000000001V16A1.3 1.3 0 0 1 10.899999999999999 17.3H7.5A1.3 1.3 0 0 1 6.2 16V14.700000000000001A1.3 1.3 0 0 1 7.5 13.4Z', 'stroke-width': 1.35, class: 'wm-k' }],
    ['path', { d: 'M7.8 4H9.2M7.8 9.4H9.2M7.8 14.8H9.2', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.8, 'stroke-opacity': 0.9, class: 'wm-shine' }],
  ]
}
