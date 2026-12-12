// forge/hand/line/vr-headset.mjs — a VR headset seen from the front: a rounded visor with an arched nose cut, two round
// lenses and strap loops on both sides; replaces the box with circles that read as a gamepad or mask.
export default function render() {
  return [
    ['path', { d: 'M7 6.5H17A3 3 0 0 1 20 9.5V15A2.5 2.5 0 0 1 17.5 17.5H14.75A2.75 2.75 0 0 0 9.25 17.5H6.5A2.5 2.5 0 0 1 4 15V9.5A3 3 0 0 1 7 6.5Z', class: 'wm-k' }],
    ['path', { d: 'M4 9.75H2.75V14.25H4M20 9.75H21.25V14.25H20', class: 'wm-k' }],
    ['path', { d: 'M9.75 11.5A1.75 1.75 0 1 1 6.25 11.5A1.75 1.75 0 1 1 9.75 11.5ZM17.75 11.5A1.75 1.75 0 1 1 14.25 11.5A1.75 1.75 0 1 1 17.75 11.5Z', class: 'wm-a' }],
  ]
}
