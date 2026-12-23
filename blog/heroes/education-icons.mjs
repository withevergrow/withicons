import { at, tile, icon, C, rgba } from '../tools/hero-kit.mjs'

// Pure artwork: a green chalkboard with a chalk "Today" heading and a wooden ledge, five sticker-style subject cards pinned
// across it (reading, maths, science, art, music), an apple on the ledge, and playful Kawaii / Plush / Sticker school
// icons (graduation cap, backpack, pencil) floating on the left, on a warm paper backdrop.
const SUBJ = [['book-open', 'Read'], ['calculator', 'Maths'], ['microscope', 'Science'], ['palette', 'Art'], ['music-note', 'Music']]
const card = ([n, label], i) => `<div class="ed-card" style="rotate:${[-3, 2, -1, 3, -2][i]}deg"><i></i>${icon(n, 'sticker', 104)}<b>${label}</b></div>`

export default {
  alt: 'Artwork of a green chalkboard titled Today with five sticker-style subject cards for reading, maths, science, art and music, an apple on its wooden ledge, and cute graduation cap, backpack and pencil icons floating beside it',
  bg: `radial-gradient(${rgba('#7A5A2E', 0.1)} 2px, transparent 2.5px) 0 0 / 36px 36px, linear-gradient(160deg, #FFF8EC 0%, #FCEBD3 100%)`,
  art: () => [
    at(`<div class="ed-board"><div class="ed-chalk">Today</div><div class="ed-row">${SUBJ.map(card).join('')}</div></div>`, { x: 560, y: 120 }),
    at(`<div class="ed-ledge"></div>`, { x: 540, y: 562 }),
    at(icon('apple', 'kawaii', 110), { x: 1260, y: 458 }),
    tile('graduation-cap', 'kawaii', { x: 230, y: 150, size: 180, tone: 'card', rot: -7 }),
    tile('backpack', 'plush', { x: 330, y: 380, size: 160, tone: 'card', rot: 5 }),
    at(icon('pencil', 'sticker', 110), { x: 180, y: 410, rot: -20 }),
  ].join(''),
  css: `
.ed-board { box-sizing: border-box; width: 880px; height: 450px; padding: 26px 40px; border-radius: 22px; background: radial-gradient(80% 90% at 40% 30%, #2F6B52 0%, #1F4E3B 100%);
  border: 18px solid #B9824A; box-shadow: inset 0 0 60px rgba(0,0,0,.35), 0 50px 90px -40px rgba(80,50,10,.6); }
.ed-chalk { font: 800 64px/1 var(--font-display); color: rgba(255,255,255,.88); letter-spacing: -.02em; margin: 0 0 34px 8px; }
.ed-row { display: flex; gap: 18px; }
.ed-card { position: relative; box-sizing: border-box; width: 146px; height: 200px; border-radius: 18px; background: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; box-shadow: 0 16px 24px -14px rgba(0,0,0,.6); }
.ed-card i { position: absolute; top: -10px; left: 50%; width: 22px; height: 22px; margin-left: -11px; border-radius: 50%; background: #FF5A36; box-shadow: 0 3px 4px rgba(0,0,0,.35); }
.ed-card b { font: 800 26px/1 var(--font-display); color: #111318; letter-spacing: -.02em; }
.ed-ledge { width: 920px; height: 30px; border-radius: 8px; background: linear-gradient(#C99359, #A06E3C); box-shadow: 0 20px 30px -14px rgba(80,50,10,.6); }
`,
}
