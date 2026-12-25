// forge/hand/kawaii/haunted-house.mjs: a violet haunted manor: pointed tower, slate roofs, glowing windows, arched door and a crescent moon.
const C3 = 'var(--with-kawaii-fill-3, #FFD23A)'
const C6 = 'var(--with-kawaii-fill-6, #A98BFF)'
const C6_2 = 'var(--with-kawaii-fill-6, #8A55E8)'
const C2 = 'var(--with-kawaii-fill-2, #B86A35)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'

export default function render() {
  return [
    ['path', { d: 'M19.6 2.2C18.4 2.8 17.8 4 18.1 5.2C18.5 6.6 19.9 7.3 21.4 6.9C20.6 8.3 18.7 8.8 17.2 7.9C15.6 7 15.2 5 16.2 3.5C17 2.4 18.3 1.9 19.6 2.2Z', fill: C3, 'fill-opacity': 0.72, stroke: 'none', class: 'wm-s' }],
    ['path', { d: 'M17.3 16.5c-.19-.32-.14-.5-.6-.5h-2.3c-.34 .01-.5 .31-.5 .6v1.9c.01 .34 .31 .5 .6 .5h2.4c.29-.02 .4-.37 .4-.6v-1.9zM11.5 21.4c.17-.07 .3-.04 .3-.3v-7.5h8v7.61c-.23 .14 .04 .19-.3 .19h-8z', fill: C6, 'fill-opacity': 0.58, stroke: 'none', 'fill-rule': 'evenodd' }],
    ['path', { d: 'M19.03 10.25c-.33-.32-.64-.55-1.13-.55h-4.4c-.04 .16-.08 .28-.3 .29h-1.4v3.61h9.1c.27 0 .25-.05 .43-.19-.05-.13-.07-.24-.16-.36l-2.14-2.8zM3.2 10Q2.4 10 2.86 9.35L7.64 2.55Q8.1 1.9 8.56 2.55L13.34 9.35Q13.8 10 13 10Z', fill: C6_2, 'fill-opacity': 0.66, stroke: 'none' }],
    ['path', { d: 'M9.65 13.42c-.09 2-3.26 1.8-3.1-.24 .17-2.01 3.19-1.81 3.1 .24zM11.8 10h-7.4v11.1c0 .19 .12 .3 .3 .3h1.8v-2.53c.01-2.19 3.19-2.19 3.2 0v2.53h1.91c.14-.23 .19 .04 .19-.3v-11.1z', fill: C6, 'fill-opacity': 0.58, stroke: 'none', 'fill-rule': 'evenodd' }],
    ['path', { d: 'M6.55 13.3A1.55 1.55 0 1 1 9.65 13.3A1.55 1.55 0 1 1 6.55 13.3ZM13.9 16.6Q13.9 16 14.5 16L16.7 16Q17.3 16 17.3 16.6L17.3 18.4Q17.3 19 16.7 19L14.5 19Q13.9 19 13.9 18.4Z', fill: C3, 'fill-opacity': 0.72, stroke: 'none' }],
    ['path', { d: 'M6.5 21.4V19C6.5 17.9 7.2 17.2 8.1 17.2C9 17.2 9.7 17.9 9.7 19V21.4Z', fill: C2, 'fill-opacity': 0.68, stroke: 'none' }],
    ['path', { d: 'M5.8 8.2L7 6.4', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M19.6 2.2C18.4 2.8 17.8 4 18.1 5.2C18.5 6.6 19.9 7.3 21.4 6.9C20.6 8.3 18.7 8.8 17.2 7.9C15.6 7 15.2 5 16.2 3.5C17 2.4 18.3 1.9 19.6 2.2Z', 'stroke-width': 1.15, class: 'wm-s' }],
    ['path', { d: 'M19.8 13.6v7.5c0 .19-.11 .3-.3 .3h-9.2M13.55 9.7h4.41c.41 0 .82 .23 1.07 .55l2.17 2.84c.27 .35 .02 .05 .12 .37-.18 .08-.2 .14-.42 .14h-9.05M11.8 10v11.1c0 .19-.11 .3-.3 .3h-6.8c-.19 0-.3-.1-.3-.3v-11.1M3.2 10Q2.4 10 2.86 9.35L7.64 2.55Q8.1 1.9 8.56 2.55L13.34 9.35Q13.8 10 13 10ZM2 21.5H22', 'stroke-width': 1.4, class: 'wm-k' }],
    ['path', { d: 'M6.55 13.3A1.55 1.55 0 1 1 9.65 13.3A1.55 1.55 0 1 1 6.55 13.3ZM6.5 21.4V19C6.5 17.9 7.2 17.2 8.1 17.2C9 17.2 9.7 17.9 9.7 19V21.4ZM13.9 16.6Q13.9 16 14.5 16L16.7 16Q17.3 16 17.3 16.6L17.3 18.4Q17.3 19 16.7 19L14.5 19Q13.9 19 13.9 18.4Z', 'stroke-width': 1.1, class: 'wm-k' }],
    ['path', { d: 'M8.1 11.9V14.7M6.7 13.3H9.5M15.6 16V19', 'stroke-width': 0.8, class: 'wm-k' }],
  ]
}
