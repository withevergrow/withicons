// forge/hand/kawaii/door-lock.mjs: a wooden door with panels and a golden padlock at its corner.
export default function render() {
  return [
    ['path', { d: 'M14.79 5.89c-.14-.49-.43-.89-.99-.89h-5.71c-.5 .01-.89 .54-.89 1v3.51c.01 .5 .54 .89 1 .89h5.71c.49-.01 .89-.55 .89-1v-3.51zM14.8 13.8c-.09-.55-.37-1-1-1h-5.6c-.46 0-.99 .39-.99 .89v3.91c-.01 .46 .38 .99 .88 .99h4.31v2.04c.02 .27 .17 .53 .27 .77h-8.27v-17.12c0-1.26 .82-2.08 2.08-2.08h9.04c1.26 0 2.08 .82 2.08 2.08v10.52h-2.8v-1z', fill: 'var(--with-kawaii-fill-2, #B86A35)', 'fill-opacity': 0.68, stroke: 'none' }],
    ['path', { d: 'M12.64 21.4h-8.24v-17.16c0-1.35 .92-2.04 2.2-2.04h9.03c1.11 .01 1.96 .85 1.96 1.97v10.61', 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: 'M2 21.6h10.56', 'stroke-width': 1.7, class: 'wm-k' }],
    ['path', { d: 'M8.2 10.4c-.28-.07-.16 .03-.43-.1-.28-.13-.56-.46-.56-.79v-3.51c-.01-.46 .38-.99 .88-.99h5.71c.46-.01 .99 .38 .99 .88v3.62c0 .41-.47 .88-.88 .88h-5.71zM12.4 18.6h-4.31c-.5-.01-.89-.54-.89-1v-3.91c.01-.5 .54-.89 1-.89h5.6c.54 0 1 .46 1 1v1c-.33 0-.66-.01-.97 .08-.76 .24-1.43 .98-1.43 1.8v1.92z', fill: 'var(--with-kawaii-fill-3, #FFE2A8)', 'fill-opacity': 0.75, stroke: 'none' }],
    ['path', { d: 'M14.8 14.64v-1.12c0-.47 .17-.96 .4-1.36 1.12-1.93 3.88-1.93 5 0 .23 .4 .4 .89 .4 1.36v1.12', 'stroke-width': 1.6, class: 'wm-a' }],
    ['path', { d: 'M14.4 14.8H20.6A2 2 0 0 1 22.6 16.8V20.4A2 2 0 0 1 20.6 22.4H14.4A2 2 0 0 1 12.4 20.4V16.8A2 2 0 0 1 14.4 14.8Z', fill: 'var(--with-kawaii-fill-3, #FFB92E)', 'fill-opacity': 0.8, 'stroke-width': 1.4, class: 'wm-s' }],
    ['path', { d: 'M16.4 17.9a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0 -2.2 0ZM17 18.4H18L18.3 20.4H16.7Z', fill: 'var(--with-kawaii-face, currentColor)', stroke: 'none', class: 'wm-s' }],
    ['path', { d: 'M6.2 6.4V4.9Q6.2 4 7.2 4', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
  ]
}
