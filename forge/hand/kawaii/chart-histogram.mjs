// forge/hand/kawaii/chart-histogram.mjs: a histogram of touching candy-coloured bars rising to a peak over an axis.
export default function render() {
  return [
    ['path', { d: 'M2.6 2.6V19.4Q2.6 21.4 4.6 21.4H22', 'stroke-width': 1.8, class: 'wm-k' }],
    ['path', { d: 'M5.8 19V14.8Q5.8 13.8 6.8 13.8H9.8V19Z', fill: 'var(--with-kawaii-fill-5, #5AB4FF)', 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M9.8 19V9Q9.8 8 10.8 8H12.8Q13.8 8 13.8 9V19Z', fill: 'var(--with-kawaii-fill-6, #A98BFF)', 'fill-opacity': 0.58, stroke: 'none' }],
    ['path', { d: 'M13.8 19V4.4Q13.8 3.4 14.8 3.4H16.8Q17.8 3.4 17.8 4.4V19Z', fill: 'var(--with-kawaii-fill-1, #FF6FA5)', 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M9.8 19h-4v-4.28c0-.48 .34-.91 .85-.91h3.07', 'stroke-width': 1.35, class: 'wm-k' }],
    ['path', { d: 'M13.8 19h-4v-10c0-.62 .38-1 1-1h2.15c.6 .01 .76 .44 .85 .92', 'stroke-width': 1.35, class: 'wm-k' }],
    ['path', { d: 'M17.8 19h-4v-14.68c0-.53 .39-.92 .92-.92h2.3c.53 .02 .78 .54 .78 1v6.78', 'stroke-width': 1.35, class: 'wm-k' }],
    ['path', { d: 'M17.8 19V11.2H20.8Q21.8 11.2 21.8 12.2V19Z', fill: 'var(--with-kawaii-fill-3, #FFD23A)', 'fill-opacity': 0.72, 'stroke-width': 1.35, class: 'wm-k' }],
    ['path', { d: 'M15.6 6V7.6', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
  ]
}
