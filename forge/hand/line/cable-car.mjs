// forge/hand/line/cable-car.mjs — an aerial cable car: one thin cable across the full width, a hanger rising from the roof
// to a grip on the cable, and a cabin with two windows and a base band (replaces the thick clipped cable and hangerless box).
export default function render() {
  return [
    ['path', { d: 'M2 5.5L22 2.5', class: 'wm-k' }],
    ['path', { d: 'M12 4V7M9.5 9.5L12 7L14.5 9.5', class: 'wm-k' }],
    ['rect', { x: 5, y: 9.5, width: 14, height: 11, rx: 2.5, class: 'wm-k' }],
    ['rect', { x: 7.5, y: 12, width: 3.25, height: 3.25, rx: 0.75, class: 'wm-k' }],
    ['rect', { x: 13.25, y: 12, width: 3.25, height: 3.25, rx: 0.75, class: 'wm-k' }],
    ['path', { d: 'M5 17.75H19', class: 'wm-k' }],
  ]
}
