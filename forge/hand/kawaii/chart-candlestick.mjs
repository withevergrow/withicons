// forge/hand/kawaii/chart-candlestick.mjs: three fat stock candles with wicks, two mint risers around one red faller.
const C1 = 'var(--with-kawaii-fill-1, #FF4F5E)'
const C4 = 'var(--with-kawaii-fill-4, #45D99A)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'

export default function render() {
  return [
    ['path', { d: 'M2.3 12Q2.3 10.6 3.7 10.6L6.1 10.6Q7.5 10.6 7.5 12L7.5 16.6Q7.5 18 6.1 18L3.7 18Q2.3 18 2.3 16.6Z', fill: C1, 'fill-opacity': 0.72, stroke: 'none' }],
    ['path', { d: 'M9.4 6.6Q9.4 5.2 10.8 5.2L13.2 5.2Q14.6 5.2 14.6 6.6L14.6 12.8Q14.6 14.2 13.2 14.2L10.8 14.2Q9.4 14.2 9.4 12.8ZM16.5 9.6Q16.5 8.2 17.9 8.2L20.3 8.2Q21.7 8.2 21.7 9.6L21.7 15.2Q21.7 16.6 20.3 16.6L17.9 16.6Q16.5 16.6 16.5 15.2Z', fill: C4, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: 'M4.3 12.6V14.2M11.4 7.2V9.4M18.5 10.2V12', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: 'M4.9 7.4v3.2M4.9 18v3M12 2.4v2.8M12 14.2v3.4M19.1 5v3.2M19.1 16.6v3.8M2.3 12Q2.3 10.6 3.7 10.6L6.1 10.6Q7.5 10.6 7.5 12L7.5 16.6Q7.5 18 6.1 18L3.7 18Q2.3 18 2.3 16.6ZM9.4 6.6Q9.4 5.2 10.8 5.2L13.2 5.2Q14.6 5.2 14.6 6.6L14.6 12.8Q14.6 14.2 13.2 14.2L10.8 14.2Q9.4 14.2 9.4 12.8ZM16.5 9.6Q16.5 8.2 17.9 8.2L20.3 8.2Q21.7 8.2 21.7 9.6L21.7 15.2Q21.7 16.6 20.3 16.6L17.9 16.6Q16.5 16.6 16.5 15.2Z', 'stroke-width': 1.6, class: 'wm-k' }],
  ]
}
