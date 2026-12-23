import { at, icon, C, rgba, INK } from '../../tools/hero-kit.mjs'

// The unzipped Line style folder as a file window: exactly the four things forge/tools/site-downloads.mjs writes
// (svg/, index.html, LICENSE.txt, README.txt), each with what it is for. svg/ is shown opened.
const K = C.line
const FILES = ['home', 'heart', 'star', 'camera', 'trash']
const row = (ic, name, what, cls = '', extra = '') => `<div class="r ${cls}"><span class="r-ic">${icon(ic, 'duo', 62, C.duo.text)}</span><code>${name}</code><span class="r-w">${what}</span>${extra}</div>`

export default {
  alt: 'An unzipped with-icons-line folder with four things inside: an svg folder opened to show home.svg, heart.svg, star.svg, camera.svg and trash.svg, an index.html offline viewer marked open this first, LICENSE.txt with the MIT licence and README.txt',
  bg: `radial-gradient(80% 80% at 50% 30%, #F4F7FF 0%, #DCE5FF 100%)`,
  art: () => at(`<div class="w">
    <div class="w-bar">${icon('folder-open', 'solid', 52, K.text)}<b>with-icons-line</b></div>
    <div class="g">
      ${row('folder-open', 'svg/', 'Every icon, one file each')}
      <div class="fs">${FILES.map(n => `<div class="f">${icon(n, 'line', 84, INK)}<code>${n}.svg</code></div>`).join('')}<div class="f f--more">${icon('more-horizontal', 'line', 84, '#4A505D')}</div></div>
    </div>
    ${row('search', 'index.html', 'Offline viewer', 'r--hi', `<span class="tag">${icon('arrow-left', 'line', 40, '#fff')}Open this first</span>`)}
    ${row('badge-check', 'LICENSE.txt', 'MIT: free for commercial use')}
    ${row('info-circle', 'README.txt', 'How to use the files')}
  </div>`, { x: 90, y: 72, w: 1420, h: 856 }),
  css: `
.w { box-sizing: border-box; height: 100%; border-radius: 36px; background: #fff; overflow: hidden; display: flex; flex-direction: column; box-shadow: 0 2px 0 rgba(17,19,24,.04), 0 50px 90px -40px rgba(30,50,130,.55); }
.w-bar { display: flex; align-items: center; gap: 20px; padding: 26px 44px; background: #C9D6FF; }
.w-bar b { font: 800 44px/1 var(--font-display); letter-spacing: -.02em; }
.r { flex: 1; display: flex; align-items: center; gap: 24px; padding: 0 44px; border-top: 2px solid ${rgba(INK, 0.08)}; }
.g { padding-bottom: 28px; } .g .r { height: 124px; border-top: 0; }
.r-ic { width: 62px; height: 62px; }
.r code { width: 330px; font: 700 40px/1 var(--font-mono); letter-spacing: -.03em; color: ${INK}; }
.r-w { font: 600 36px/1.1 var(--font-display); color: #4A505D; letter-spacing: -.01em; }
.r--hi { background: #FFF1BF; } .r--hi .r-w { color: ${INK}; }
.tag { margin-left: auto; display: flex; align-items: center; gap: 12px; padding: 14px 28px 14px 20px; border-radius: 999px; background: ${INK}; color: #fff; font: 700 34px/1 var(--font-display); }
.fs { margin: 0 44px 0 130px; display: grid; grid-template-columns: repeat(5, 1fr) 100px; gap: 16px; }
.f { height: 176px; border-radius: 24px; background: #F6F7FB; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px; }
.f code { font: 600 30px/1 var(--font-mono); letter-spacing: -.05em; color: ${INK}; } .f--more { background: none; }
`,
}
