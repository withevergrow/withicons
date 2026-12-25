// forge/hand/brutal/users-x.mjs — two people with a red cross badge
import { brutal, a, badge, person } from '../../styles/_brutal-hand-1.mjs'


export default () => brutal('BFPN', [a(...person(15.4, 18, 0.8, 'P', 'N')), ...person(8.8, 20, 0.86), badge('x', 18.4, 17.6, 3.8)])
