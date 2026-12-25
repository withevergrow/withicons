// forge/hand/kawaii/satellite.mjs: a gold-bodied satellite with two blue solar panels, an antenna dish and a pink sensor.
const C5 = 'var(--with-kawaii-fill-5, #3E78E0)'
const C5_2 = 'var(--with-kawaii-fill-5, #9FB2CC)'
const C1 = 'var(--with-kawaii-fill-1, #FF6FA5)'
const C3 = 'var(--with-kawaii-fill-3, #FFB92E)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'

export default function render() {
  return [
    ['path', { d: 'M1.18 17.59Q.54 16.95 1.18 16.31L4.72 12.78Q5.35 12.14 5.99 12.78L9.81 16.6Q10.44 17.23 9.81 17.87L6.27 21.4Q5.64 22.04 5 21.4ZM17.59 1.18Q16.95 .54 16.31 1.18L12.78 4.72Q12.14 5.35 12.78 5.99L16.6 9.81Q17.23 10.44 17.87 9.81L21.4 6.27Q22.04 5.64 21.4 5Z', fill: C5, 'fill-opacity': 0.66, stroke: 'none' }],
    ['path', { d: 'M13.56 19.78C15.82 21.48 21.48 15.82 19.78 13.56Z', fill: C5_2, 'fill-opacity': 0.34, stroke: 'none' }],
    ['path', { d: 'M19.39 20.73A.95 .95-45 1 1 20.73 19.39A.95 .95-45 1 1 19.39 20.73Z', fill: C1, 'fill-opacity': 1, stroke: 'none' }],
    ['path', { d: 'M13.68 12.37c-.1 1.82-2.91 1.65-2.8-.18 .12-1.83 2.9-1.65 2.8 .18zM10.58 6.05c-.58-.43-1.29-.65-1.87-.08l-2.66 2.65c-.57 .57-.56 1.39 0 1.96l5.54 5.53c.57 .57 1.39 .57 1.96 0l2.64-2.65c.53-.53 .42-1.36-.08-1.87l-5.53-5.54z', fill: C3, 'fill-opacity': 0.8, stroke: 'none', 'fill-rule': 'evenodd' }],
    ['path', { d: 'M11.29 13.27A1.4 1.4-45 1 1 13.27 11.29A1.4 1.4-45 1 1 11.29 13.27Z', fill: C1, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M7.19 9.45L7.76 10.02', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M7.93 14.66l1.09-1.09M13.57 9.02l1.09-1.09', 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: 'M1.18 17.59Q.54 16.95 1.18 16.31L4.72 12.78Q5.35 12.14 5.99 12.78L9.81 16.6Q10.44 17.23 9.81 17.87L6.27 21.4Q5.64 22.04 5 21.4ZM17.59 1.18Q16.95 .54 16.31 1.18L12.78 4.72Q12.14 5.35 12.78 5.99L16.6 9.81Q17.23 10.44 17.87 9.81L21.4 6.27Q22.04 5.64 21.4 5ZM6.13 10.66Q5.07 9.6 6.13 8.54L8.54 6.13Q9.6 5.07 10.66 6.13L16.03 11.51Q17.09 12.57 16.03 13.63L13.63 16.03Q12.57 17.09 11.51 16.03Z', 'stroke-width': 1.45, class: 'wm-k' }],
    ['path', { d: 'M2.95 14.55L8.04 19.64M3.09 19.5L7.9 14.69M14.55 2.95L19.64 8.04M19.5 3.09L14.69 7.9', 'stroke-width': 0.85, class: 'wm-k' }],
    ['path', { d: 'M13.56 19.78C15.82 21.48 21.48 15.82 19.78 13.56Z', 'stroke-width': 1.35, class: 'wm-k' }],
    ['path', { d: 'M14.86 14.86l1.67 1.67', 'stroke-width': 1.4, class: 'wm-k' }],
    ['path', { d: 'M18.08 18.08l1.25 1.25', 'stroke-width': 1.3, class: 'wm-k' }],
    ['path', { d: 'M7.62 12.14L12.14 7.62M11.29 13.27A1.4 1.4-45 1 1 13.27 11.29A1.4 1.4-45 1 1 11.29 13.27Z', 'stroke-width': 1, class: 'wm-k' }],
  ]
}
