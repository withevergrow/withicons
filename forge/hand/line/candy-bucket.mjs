// forge/hand/line/candy-bucket.mjs — a trick-or-treat pumpkin pail: a round jack-o'-lantern body with triangle eyes and
// a grin, an arched handle, and one twist-wrapped sweet tilted on the rim, replacing the bucket stuffed with candy.
export default function render() {
  return [
    ['path', { d: 'M4.5 11C4.5 -0.25 19.5 -0.25 19.5 11' }],
    ['path', { d: 'M4.5 11H19.5C21.75 13 21.5 19.5 17.5 21.5H6.5C2.5 19.5 2.25 13 4.5 11Z' }],
    ['path', { d: 'M8 16L9.25 14L10.5 16Z' }],
    ['path', { d: 'M13.5 16L14.75 14L16 16Z' }],
    ['path', { d: 'M9 18.5C10.75 19.5 13.25 19.5 15 18.5' }],
    ['path', { d: 'M9.96 8.7A2.25 1.6 -25 0 1 14.04 6.8A2.25 1.6 -25 0 1 9.96 8.7Z' }],
    ['path', { d: 'M9.96 8.7L8.45 10.78L7.39 8.52ZM14.04 6.8L16.61 6.98L15.55 4.72Z' }],
  ]
}
