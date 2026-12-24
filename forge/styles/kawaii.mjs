// KAWAII — creative. The cutest set on the web, built on the baby schema
// (Kindchenschema): every sharp corner is filleted generously so silhouettes go
// chubby, a soft thick outline in currentColor holds a pastel body from a
// six-colour candy-box palette, and the largest open area of the body gets a
// tiny face: low, wide-set dot eyes, a "u" or "w" smile and pink blush. Line glyphs
// (arrows, checks, type, charts) are plump candy tubes in the same recipe: pastel
// core, ink outline, a short shine. Variants keep their object whole: a slash or a
// round badge lies over it, with no gaps.
//
// Colours (every one a CSS custom property with a literal fallback):
//   --with-kawaii-fill-1 #FF6FA5 strawberry  --with-kawaii-fill-4 #45D99A mint
//   --with-kawaii-fill-2 #FF9A66 peach       --with-kawaii-fill-5 #5AB4FF baby blue
//   --with-kawaii-fill-3 #FFD23A lemon       --with-kawaii-fill-6 #A98BFF lavender
//   --with-kawaii-blush #FF6F9C, --with-kawaii-shine #FFFFFF, --with-kawaii-accent #FF5C9A (hearts),
//   --with-kawaii-sparkle #FFB627, --with-kawaii-face (eyes and mouth, defaults to currentColor).
// The fallback of a fill role is tuned to the subject (red, brown, cream, grey...): ./_kawaii-color.mjs, one line per
// colour set. Bodies are translucent: soft pastels on white, jewel tones on dark. Static icons are drawn by
// ./_kawaii-draw.mjs (parts in distance fields), Live icons and people avatars by ./_kawaii-core.mjs. Per-icon
// expression, face position and redrawn fronts: ./_kawaii-tune.mjs; the outline is about 1.65 on simple drawings and
// thins to 1.25 on busy ones: ./_kawaii-weight.mjs.
import { render as renderCore, INK } from './_kawaii-core.mjs'
import { draw } from './_kawaii-draw.mjs'
import { isPerson } from './_people.mjs'
import { kawaiiSnowman } from './_kawaii-snowman.mjs'
import { kawaiiDragon } from './_kawaii-dragon.mjs'

export default {
  name: 'kawaii',
  title: 'Kawaii',
  kind: 'creative',
  description: 'Chubby pastel shapes with a soft thick outline and a tiny blushing face: the cutest icons on the web.',
  strokeWidth: INK,
  root: { fill: 'none', stroke: 'currentColor', 'stroke-width': INK, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
  render(icon) {
    // hand-drawn per-icon drawings (the skeleton stays the base for every other style)
    if (icon.name === 'snowman' && !icon.params) { try { return kawaiiSnowman() } catch { /* the generic build below */ } }
    if (icon.name === 'dragon-head' && !icon.params) { try { return kawaiiDragon() } catch { /* the generic build below */ } }
    try {
      const nodes = icon.params || isPerson(icon) ? renderCore(icon) : draw(icon)
      if (nodes && nodes.length) return nodes
    } catch { /* degrade below: never throw */ }
    // fallback: the plain skeleton at kawaii weight, so nothing ever renders empty
    return (icon.paths || []).filter(p => p && p.d).map(p => ['path', { d: p.d }])
  },
}
