// forge/hand/kawaii/playground.mjs: a play tower with a red roof, ladder and platform, and a sunny yellow slide curling to the ground.
export default function render() {
  return [
    ['path', { d: 'M22.29 18.51c-.13-.54-.46-1.1-1.1-1.1h-2.15c-1.91-.03-3.09-1.84-3.83-3.36l-.96-2-.51-.91c-.51-.92-1.44-1.74-2.54-1.74h-2.4v1.2h1.58c.28 .02 .7 .44 .7 .72v.96c0 .29-.31 .5-.52 .64 .73 .44 1.15 1.16 1.51 1.91l1.04 2.18c.96 2.02 2.71 3.78 5.08 3.79h2.81c.76 0 1.31-.54 1.3-1.3v-.99z', fill: 'var(--with-kawaii-fill-3, #FFD23A)', 'fill-opacity': 0.72, stroke: 'none' }],
    ['path', { d: 'M2.8 10.6H10.2A0.9 0.9 0 0 1 11.1 11.5V12.1A0.9 0.9 0 0 1 10.2 13H2.8A0.9 0.9 0 0 1 1.9 12.1V11.5A0.9 0.9 0 0 1 2.8 10.6Z', fill: 'var(--with-kawaii-fill-4, #45D99A)', 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M5.7 2.3C6.1 1.8 6.9 1.8 7.3 2.3L11.2 6.2C11.8 6.9 11.4 7.8 10.5 7.8H2.5C1.6 7.8 1.2 6.9 1.8 6.2Z', fill: 'var(--with-kawaii-fill-1, #FF4F5E)', 'fill-opacity': 0.72, stroke: 'none' }],
    ['path', { d: 'M3.7 7.85L3.7 10.55M3.7 13.05L3.7 21.4M9.3 7.85L9.3 9.35M9.3 13.05L9.3 21.4M3.7 15.4L9.3 15.4M3.7 18.6L9.3 18.6', 'stroke-width': 1.35, class: 'wm-k' }],
    ['path', { d: 'M8.8 10.55L8.8 9.4L11.2 9.4C15 9.4 14.6 17.4 19.2 17.4L21 17.4C21.8 17.4 22.3 17.9 22.3 18.7L22.3 19.5C22.3 20.3 21.8 20.8 21 20.8L18.4 20.8C12.88 20.8 12.78 14.04 10.62 12.95', 'stroke-width': 1.4, class: 'wm-k' }],
    ['path', { d: 'M11.6 11.2C13.8 11.6 13.8 19 18.8 19.1H20.6', 'stroke-width': 0.8, class: 'wm-k' }],
    ['path', { d: 'M2.8 10.6H10.2A0.9 0.9 0 0 1 11.1 11.5V12.1A0.9 0.9 0 0 1 10.2 13H2.8A0.9 0.9 0 0 1 1.9 12.1V11.5A0.9 0.9 0 0 1 2.8 10.6ZM5.7 2.3C6.1 1.8 6.9 1.8 7.3 2.3L11.2 6.2C11.8 6.9 11.4 7.8 10.5 7.8H2.5C1.6 7.8 1.2 6.9 1.8 6.2Z', 'stroke-width': 1.4, class: 'wm-k' }],
    ['path', { d: 'M4.2 6L6 4.2', stroke: 'var(--with-kawaii-shine, #FFFFFF)', 'stroke-width': 0.8, 'stroke-opacity': 0.9, class: 'wm-shine' }],
  ]
}
