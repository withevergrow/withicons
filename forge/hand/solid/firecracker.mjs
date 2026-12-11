// forge/hand/solid/firecracker.mjs — solid firecracker: a rolled paper cylinder split by two wrap bands, a fuse curling from its top and three spark rays fanning out from the lit tip.
export default function render() {
  return [
    ['path', {
      d: 'M7.5 10.5H13Q14.5 10.5 14.5 12V13Q10.25 14.5 6 13V12Q6 10.5 7.5 10.5Z' +
        'M6 14.5Q10.25 16 14.5 14.5V17Q10.25 18.5 6 17Z' +
        'M6 18.5Q10.25 20 14.5 18.5V20.5Q14.5 22 13 22H7.5Q6 22 6 20.5Z',
      class: 'wm-k',
    }],
    ['path', { d: 'M10.25 10C10.25 8.5 11.5 8.5 12.75 7.25', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', {
      d: 'M12.75 4.5V1.75M14.7 5.3L16.64 3.36M15.5 7.25H18.25',
      fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', class: 'wm-a',
    }],
  ]
}
