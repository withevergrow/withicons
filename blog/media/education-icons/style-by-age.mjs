import { at, icon, C, rgba, INK } from '../../tools/hero-kit.mjs'

// One topic (what plants need), two worksheets with the same three icons: big kawaii pictures to tick for young children,
// small line icons beside written questions for older students.
const K = C.kawaii.text, B = C.line.text, W = 700, H = 700, Y = 72
const KIDS = [['sun', 'Sun'], ['droplet', 'Water'], ['wind', 'Air'], ['shoe', 'Shoe']]
const OLD = [['sun', 'Why do leaves face the light?'], ['droplet', 'How does water reach a leaf?'], ['wind', 'Which gas do plants take in?']]
const cap = (who, style, col) => `<div class="ag-cap"><b>${who}</b><span style="color:${col}">${style}</span></div>`

export default {
  alt: 'Two worksheets on what plants need: for young children, four big cute kawaii pictures of the sun, water, air and a shoe with words and tick boxes; for older students, small line icons of the sun, water and air beside three written questions with answer lines',
  bg: `radial-gradient(${rgba(INK, 0.07)} 2px, transparent 2.5px) 0 0 / 34px 34px, linear-gradient(160deg, #FFF9EF, #F8ECD8)`,
  art: () => [
    at(`<div class="ag"><b class="ag-t">Tick what a plant needs</b><div class="ag-g">${KIDS.map(([n, l]) => `<div class="ag-k">${icon(n, 'kawaii', 164)}<span><i></i>${l}</span></div>`).join('')}</div></div>`, { x: 76, y: Y, w: W, h: H }),
    at(`<div class="ag"><b class="ag-t">What plants need</b>${OLD.map(([n, q], i) => `<div class="ag-q">${icon(n, 'line', 64, INK)}<div><p>${i + 1}. ${q}</p><i></i><i></i></div></div>`).join('')}</div>`, { x: 824, y: Y, w: W, h: H }),
    at(cap('Young children', 'Kawaii, big pictures', K), { x: 76, y: 812, w: W }),
    at(cap('Older students', 'Line, small markers', B), { x: 824, y: 812, w: W }),
  ].join(''),
  css: `
.ag { box-sizing: border-box; height: 100%; padding: 44px 46px; border-radius: 10px; background: #fff; color: ${INK}; box-shadow: 0 2px 0 rgba(17,19,24,.05), 0 44px 80px -44px rgba(110,70,10,.6); display: flex; flex-direction: column; }
.ag-t { font: 800 50px/1 var(--font-display); letter-spacing: -.035em; }
.ag-g { flex: 1; margin-top: 30px; display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; gap: 20px; }
.ag-k { border-radius: 28px; border: 3px solid ${rgba(INK, 0.12)}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; }
.ag-k span:not(.hk-icon) { display: flex; align-items: center; gap: 16px; font: 800 42px/1 var(--font-display); letter-spacing: -.02em; }
.ag-k i { width: 38px; height: 38px; box-sizing: border-box; border: 4px solid ${INK}; border-radius: 9px; }
.ag-q { flex: 1; display: flex; gap: 26px; margin-top: 34px; }
.ag-q > div { flex: 1; } .ag-q .hk-icon { flex: none; }
.ag-q p { margin: 12px 0 0; font: 600 34px/1.15 var(--font-display); letter-spacing: -.02em; white-space: nowrap; }
.ag-q i { display: block; height: 50px; border-bottom: 2.5px dashed ${rgba(INK, 0.35)}; }
.ag-cap { display: flex; flex-direction: column; align-items: center; gap: 14px; }
.ag-cap b { font: 800 50px/1 var(--font-display); letter-spacing: -.035em; }
.ag-cap span { font: 700 36px/1 var(--font-display); letter-spacing: -.02em; }
`,
}
