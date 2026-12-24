// forge/hand/kawaii/remote-control.mjs: a lavender remote with a red power button, a sky direction pad and lemon keys, sending two signal waves.
export default function render() {
  return [
    ['path', { d: 'M10.68 19.39c-.25 1-1.8 .62-1.56-.38 .25-1 1.8-.62 1.56 .38zM13.23 11.4c-.22 1.62-2.78 1.18-2.46-.4 .32-1.61 2.69-1.21 2.46 .4zM14.09 15.6c-.26 2.73-4.44 2.34-4.18-.4 .26-2.73 4.44-2.34 4.18 .4zM14.88 19.39c-.25 1-1.8 .62-1.56-.38 .25-1 1.8-.62 1.56 .38zM16.99 11c-.18-1.39-1.26-2.79-2.79-2.79h-4.2c-1.62-.01-3 1.37-3 2.99v8.2c.01 1.54 1.53 2.8 3 2.8h4c1.62 0 3-1.38 3-3v-8.2z', fill: 'var(--with-kawaii-fill-6, #A98BFF)', 'fill-opacity': 0.58, 'fill-rule': 'evenodd', stroke: 'none' }],
    ['path', { d: 'M10.75 11.2a1.25 1.25 0 1 0 2.5 0a1.25 1.25 0 1 0 -2.5 0Z', fill: 'var(--with-kawaii-fill-1, #FF4F5E)', 'fill-opacity': 0.72, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M9.9 15.4a2.1 2.1 0 1 0 4.2 0a2.1 2.1 0 1 0 -4.2 0Z', fill: 'var(--with-kawaii-fill-5, #5AB4FF)', 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M9.1 19.2a.8 .8 0 1 0 1.6 0a.8 .8 0 1 0 -1.6 0ZM13.3 19.2a.8 .8 0 1 0 1.6 0a.8 .8 0 1 0 -1.6 0Z', fill: 'var(--with-kawaii-fill-3, #FFD23A)', 'fill-opacity': 0.72, 'fill-rule': 'evenodd', stroke: 'none' }],
    ['path', { d: 'M6.4 4.4C9.6 1.4 14.4 1.4 17.6 4.4M8.8 6.4C10.7 4.8 13.3 4.8 15.2 6.4', 'stroke-width': 1.35, class: 'wm-s' }],
    ['path', { d: 'M10 8.2H14A3 3 0 0 1 17 11.2V19.2A3 3 0 0 1 14 22.2H10A3 3 0 0 1 7 19.2V11.2A3 3 0 0 1 10 8.2Z', 'stroke-width': 1.45, class: 'wm-k' }],
    ['path', { d: 'M10.75 11.2a1.25 1.25 0 1 0 2.5 0a1.25 1.25 0 1 0 -2.5 0Z', 'stroke-width': 1.05, class: 'wm-a' }],
    ['path', { d: 'M9.9 15.4a2.1 2.1 0 1 0 4.2 0a2.1 2.1 0 1 0 -4.2 0Z', 'stroke-width': 1.1, class: 'wm-k' }],
    ['path', { d: 'M9.1 19.2a.8 .8 0 1 0 1.6 0a.8 .8 0 1 0 -1.6 0ZM13.3 19.2a.8 .8 0 1 0 1.6 0a.8 .8 0 1 0 -1.6 0Z', 'stroke-width': 0.9, class: 'wm-k' }],
    ['path', { d: 'M11.45 15.4a.55 .55 0 1 0 1.1 0a.55 .55 0 1 0 -1.1 0Z', fill: 'currentColor', stroke: 'none' }],
  ]
}
