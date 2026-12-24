// forge/hand/kawaii/plumbob.mjs: the floating green crystal: a faceted diamond with light and deep green faces.
export default function render() {
  return [
    ['path', { d: 'M12 13v9.7c-.3-.08-.63-.2-.8-.5l-5.66-10.3c-.11-.19-.15-.4-.19-.61l6.65 1.71v-11.7c.33 .11 .12-.06 .44 .15 .1 .07 .29 .25 .36 .35l5.6 8.6c.19 .29 .24 .6 .24 .94l-6.64 1.66z', fill: 'var(--with-kawaii-fill-4, #2FCB5A)', 'fill-opacity': 0.72, stroke: 'none' }],
    ['path', { d: 'M11.2 1.8c.11-.11 .23-.26 .36-.35 .32-.21 .11-.04 .44-.15v11.7l-6.65-1.71c.02-.32 .07-.61 .25-.89l5.6-8.6z', fill: 'var(--with-kawaii-fill-4, #A6EE6A)', 'fill-opacity': 0.8, stroke: 'none' }],
    ['path', { d: 'M12.8 22.2c-.11 .11-.23 .26-.36 .35-.32 .21-.11 .04-.44 .15v-9.7l6.64-1.66c-.04 .2-.08 .38-.18 .56l-5.66 10.3z', fill: 'var(--with-kawaii-fill-4, #159A48)', 'fill-opacity': 0.8, stroke: 'none' }],
    ['path', { d: 'M11.2 1.8Q12 0.8 12.8 1.8L18.4 10.4Q18.9 11.2 18.4 12L12.8 22.2Q12 23.2 11.2 22.2L5.6 12Q5.1 11.2 5.6 10.4Z', 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: 'M5.6 11.2l6.4 1.8 6.4-1.8M12 2v20', 'stroke-width': 1.05, class: 'wm-k' }],
    ['path', { d: 'M9 8.6L10.4 6.2', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
  ]
}
