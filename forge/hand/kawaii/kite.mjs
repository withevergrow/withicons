// forge/hand/kawaii/kite.mjs: a diamond kite in four bright panels, flying at an angle with a red bow on its curling tail.
const C1 = 'var(--with-kawaii-fill-1, #FF6FA5)'
const C3 = 'var(--with-kawaii-fill-3, #FFD23A)'
const C5 = 'var(--with-kawaii-fill-5, #5AB4FF)'
const C4 = 'var(--with-kawaii-fill-4, #45D99A)'
const C1_2 = 'var(--with-kawaii-fill-1, #FF4F5E)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'

export default function render() {
  return [
    ['path', { d: 'M19.54 2.68c-.1-.3-.2-.47-.41-.7l-4.93 5.62 6.26 3.42c.11-.21 .24-.44 .2-.69l-1.12-7.65z', fill: C1, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M7.7 3.2c.22-.14 .45-.28 .72-.31l9.89-1.07c.32-.03 .55 .04 .84 .17l-4.95 5.61-6.5-4.4z', fill: C3, 'fill-opacity': 0.72, stroke: 'none' }],
    ['path', { d: 'M14.2 7.6l-6.87 6.11c.27 .08 .46 .13 .75 .07l11.67-2.37c.28-.05 .5-.21 .71-.39l-6.26-3.42z', fill: C5, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M7.37 3.99c.07-.33 .14-.51 .33-.79l6.5 4.4-6.87 6.11c-.2-.28-.3-.45-.29-.81l.33-8.91z', fill: C4, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M4.43 18.09Q5 17.9 4.61 17.44L2.99 15.49Q2.6 15.03 2.43 15.6L1.61 18.49Q1.44 19.06 2.02 18.88ZM5.32 18.28Q5 17.9 5.47 17.74L8.09 16.89Q8.56 16.74 8.42 17.22L7.54 20.29Q7.4 20.77 7.08 20.39Z', fill: C1_2, 'fill-opacity': 0.72, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M11.4 3.8L14.4 3.3', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M7 14l-.89 .83c-.88 .81-1.38 1.75-1.11 2.96 .15 .64 .48 1.07 1.06 1.38M7.81 19.46l1.41 .05c.48 .02 1.05 .15 1.45 .43 .42 .28 .75 .65 1.22 .87 .91 .43 2.13 .42 2.9-.3 .28-.25 .45-.57 .61-.91', 'stroke-width': 1.25, class: 'wm-a' }],
    ['path', { d: 'M18.34 1.82c.57 .02 1.09 .12 1.19 .8l1.12 7.55c.08 .57-.23 1.1-.82 1.22l-6.22 1.27M8.13 13.77c-.84 .13-.99-.05-1.09-.84M7.36 4.07c.11-.69 .38-1.11 1.13-1.19l4.86-.52M18.31 1.82Q19.4 1.7 19.56 2.79L20.64 10.11Q20.8 11.2 19.72 11.42L8.08 13.78Q7 14 7.04 12.9L7.36 4.1Q7.4 3 8.49 2.88Z', 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: 'M19.4 1.7L7 14ZM7.4 3L20.8 11.2Z', 'stroke-width': 1.1, class: 'wm-k' }],
    ['path', { d: 'M4.43 18.09Q5 17.9 4.61 17.44L2.99 15.49Q2.6 15.03 2.43 15.6L1.61 18.49Q1.44 19.06 2.02 18.88ZM5.32 18.28Q5 17.9 5.47 17.74L8.09 16.89Q8.56 16.74 8.42 17.22L7.54 20.29Q7.4 20.77 7.08 20.39Z', 'stroke-width': 1.15, class: 'wm-a' }],
  ]
}
