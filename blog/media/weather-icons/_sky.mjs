import { icon } from '../../tools/hero-kit.mjs'

// Clay weather icons in the colours the post describes: yellow sun, pale cloud, blue rain, yellow bolt. Clay's roles
// differ per icon (the drops are c3 behind a sun or moon, c2 on their own), so each icon gets its own small palette.
const CLOUD = { c1: '#A9C0DC', tint: '#FFFFFF', shadow: '#3C5580' }
const SUN = { c1: '#FFC53D', c2: '#FFB020', c3: '#F59A1B' }
const RAIN = '#2F7BF0'
const LOOK = {
  sun: SUN, moon: { c1: '#FFD873' },
  'cloud-sun': { ...CLOUD, c2: '#FFC53D', c3: '#F59A1B' }, 'cloud-moon': { ...CLOUD, c2: '#FFD873', c3: '#F0B63C' },
  'cloud-sun-rain': { ...CLOUD, c2: '#FFC53D', c3: RAIN }, 'cloud-moon-rain': { ...CLOUD, c2: '#FFD873', c3: RAIN },
  'cloud-rain': { ...CLOUD, c1: '#8DA6C6', c2: RAIN, c3: RAIN }, 'cloud-lightning': { ...CLOUD, c1: '#7F95B5', c2: '#FFC53D', c3: '#F59A1B' },
}
export const wx = (name, size) => `<span style="display:inline-block;line-height:0;${Object.entries(LOOK[name] || {}).map(([k, v]) => `--with-clay-${k}:${v}`).join(';')}">${icon(name, 'clay', size)}</span>`
