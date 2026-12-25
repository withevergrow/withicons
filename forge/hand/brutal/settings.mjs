// forge/hand/brutal/settings.mjs: eight square-toothed steel cog with a coloured hub
import { brutal, p, ci, po } from '../../styles/_brutal-hand-1.mjs'

const cog = po(Array.from({ length: 8 }, (_, i) => [[-14, 7.3], [-9.5, 10], [9.5, 10], [14, 7.3]].map(([g, r]) => { const q = (i * 45 + g) * Math.PI / 180; return `${12 + r * Math.sin(q)} ${12 - r * Math.cos(q)}` }).join(' ')).join(' '), 0.7)

export default function render() {
  return brutal('KB', [p(cog, 'K'), p(ci(12, 12, 3.1), 'B', 1.4)])
}
