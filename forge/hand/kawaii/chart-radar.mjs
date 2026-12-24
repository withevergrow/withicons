// forge/hand/kawaii/chart-radar.mjs: a pentagon radar chart with a pale web and one bold pink data shape.
export default function render() {
  return [
    ['path', { d: 'M12.51 5.58c-.38-.35-.68-.47-1.13-.1l-5.42 4.45c-.39 .32-.47 .78-.23 1.21l2.77 5.05c.22 .4 .6 .75 1.05 .87l6.5 1.72c.32 .09 .57-.23 .59-.52l.36-6.61c.03-.41-.14-.9-.4-1.21l-4.09-4.86zM18.62 19.95c-.36 .73-.78 1.23-1.67 1.23h-9.78c-.73 0-1.51-.39-1.75-1.13l-3.07-9.39c-.25-.76-.06-1.6 .61-2.09l8-5.82c.62-.44 1.46-.44 2.08 0l8 5.82c.67 .49 .86 1.33 .61 2.09l-3.03 9.29z', fill: 'var(--with-kawaii-fill-5, #8FD3FF)', 'fill-opacity': 0.36, stroke: 'none' }],
    ['path', { d: 'M10.87 2.82Q12 2 13.13 2.82L20.95 8.5Q22.08 9.32 21.65 10.66L18.66 19.84Q18.23 21.18 16.83 21.18L7.17 21.18Q5.77 21.18 5.34 19.84L2.35 10.66Q1.92 9.32 3.05 8.5Z', 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: 'M12 5.19v-2.39M16.93 11l4.39-1.43M16.45 18.72l1.31 1.81M8.96 16.79l-2.72 3.74M5.56 10.51l-2.88-.94', stroke: 'var(--with-kawaii-fill-5, #5AB4FF)', 'stroke-width': 0.8, class: 'wm-k' }],
    ['path', { d: 'M15.59 9.21l1.79 1.3c.17 .12 .29 .33 .22 .55l-.66 2.02M10.93 17.45h-2.14c-.21 0-.38-.19-.44-.38l-.9-2.78', stroke: 'var(--with-kawaii-fill-5, #5AB4FF)', 'stroke-width': 0.8, class: 'wm-k' }],
    ['path', { d: 'M11.38 5.48Q12 4.97 12.51 5.58L16.53 10.35Q17.04 10.96 17 11.76L16.65 18.15Q16.61 18.95 15.84 18.74L9.66 17.09Q8.88 16.89 8.5 16.19L5.73 11.14Q5.35 10.44 5.96 9.93Z', fill: 'var(--with-kawaii-fill-1, #FF6FA5)', 'fill-opacity': 0.7, 'stroke-width': 1.35, class: 'wm-a' }],
    ['path', { d: 'M8.78 12.81a.67 .41 0 1 0 1.33 0a.67 .41 0 1 0 -1.33 0ZM13.88 12.81a.67 .41 0 1 0 1.33 0a.67 .41 0 1 0 -1.33 0Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.6, stroke: 'none' }],
    ['path', { d: 'M11.59 12.65Q12 13.15 12.41 12.65', stroke: 'var(--with-kawaii-face, currentColor)', 'stroke-width': 0.42 }],
    ['path', { d: 'M9.82 12.2a.58 .58 0 1 0 1.17 0a.58 .58 0 1 0 -1.17 0ZM13.01 12.2a.58 .58 0 1 0 1.17 0a.58 .58 0 1 0 -1.17 0Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none' }],
  ]
}
