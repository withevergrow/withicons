import { icon } from '../../tools/hero-kit.mjs'

// Soft 3D weather icons: their own default colours are already the ones the post describes (yellow sun and moon, blue
// cloud and rain, yellow bolt), so no per-image palette is needed.
export const wx = (name, size) => `<span style="display:inline-block;line-height:0">${icon(name, 'soft3d', size)}</span>`
