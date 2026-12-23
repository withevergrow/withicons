import { at, icon, C, rgba, INK } from '../../tools/hero-kit.mjs'

// Top: three icons people mix up, each with its own job and what you would be saying by tapping it.
// Bottom: the two share icons, joined by an equals sign, because they do the same job.
const THREE = [['heart', 'Like', '“I love this”'], ['star', 'Rate', '“Four out of five”'], ['bookmark', 'Save for later', '“I’ll read it tonight”']]
const W = 464, GAP = 40
const head = (t, y) => at(`<b class="hd">${t}</b>`, { x: 64, y })

export default {
  alt: 'Two groups of look-alike icons. Three icons, three jobs: a heart means like, a star means rate, a bookmark ribbon means save for later. Two icons, one job: the box with an arrow up on Apple devices and the three joined dots on Android and the web both mean share',
  bg: `linear-gradient(180deg, #F6F4FF 0%, #E6E1FF 100%)`,
  art: () => [
    head('Three icons, three jobs', 68),
    ...THREE.map(([n, w, q], i) => at(`<div class="k">${icon(n, 'solid', 132, C.duo.text)}<b>${w}</b><span>${q}</span></div>`, { x: 64 + i * (W + GAP), y: 144, w: W, h: 370 })),
    head('Two icons, one job', 572),
    at(`<div class="k k--s">${icon('share-2', 'line', 150, C.duo.text)}<div><b>Share</b><span>iPhone, iPad, Mac</span></div></div>`, { x: 64, y: 648, w: 676, h: 288 }),
    at(`<div class="k k--s">${icon('share', 'line', 150, C.duo.text)}<div><b>Share</b><span>Android, websites</span></div></div>`, { x: 860, y: 648, w: 676, h: 288 }),
    at(`<div class="eq"><i></i><i></i></div>`, { cx: 800, cy: 792, w: 76 }),
  ].join(''),
  css: `
.hd { font: 800 48px/1 var(--font-display); letter-spacing: -.03em; white-space: nowrap; }
.k { box-sizing: border-box; height: 100%; border-radius: 36px; background: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 22px; box-shadow: 0 2px 0 rgba(17,19,24,.04), 0 36px 60px -36px rgba(60,40,140,.5); }
.k b { font: 800 60px/1 var(--font-display); letter-spacing: -.035em; }
.k span:not(.hk-icon) { font: 600 38px/1 var(--font-display); color: #4A505D; letter-spacing: -.01em; }
.k--s { flex-direction: row; gap: 44px; } .k--s div { display: flex; flex-direction: column; gap: 18px; }
.eq { display: grid; gap: 18px; } .eq i { height: 14px; border-radius: 7px; background: ${INK}; }
`,
}
