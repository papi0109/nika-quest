const palette: Record<string,string> = {
  k:'#28213e', d:'#383a64', h:'#66678c', s:'#ffcb9b', l:'#ffe0b3', r:'#f26075', m:'#ad385e',
  b:'#267faf', a:'#5ed4ee', y:'#ffc450', o:'#ad6838', w:'#fff9e9', g:'#a69ab0', p:'#ff9fac',
}

const hero = [
  '...........kkkkkkkkk............',
  '.........kkdddddddddkk..........',
  '.......kkddhhdddhhddddk.........',
  '......kddhhdddhhdddddddk........',
  '.....kddhdddddddddddddddk.......',
  '.....kddddddkddkddkkddddk.......',
  '....kdddddkkskdkskllkdddk.......',
  '....kddddkslkkkskllllkddk.......',
  '....kdddklsllslllllllkdk........',
  '.....kddklslkllllkllskk.........',
  '.....kddklslkllllkllsk..........',
  '......kkspllllllllplsk..........',
  '.......ksslllkkkkllssk..........',
  '........ksllkrwwkllsk...........',
  '.........ksskrppkssk............',
  '........kkksskkksskk............',
  '......kkrrbkksskkbrrkk..........',
  '....kkoyokrrbbbbrrkarrk.........',
  '...koyyyorkrraabbkaakk..........',
  '...koykyorkbbbaakbbkggggggggkk..',
  '...koyyyokrbbbkksskgghwwhgghgk..',
  '....kookkrrbabkaaskghwwhgghhk...',
  '....kmrrkrbabkaasskghhhghhhhk...',
  '...kmrrrkbabbkkksskghhhhhhhk....',
  '..kmrrrrkbaabbbkkkkkkkkkkkkk....',
  '.kmrrrrmkbbbbbbkdkk.............',
  '.krrrrmmkkbbbbddk...............',
  '..kkmmmk.kddkkddk...............',
  '....kkk.kdddkkdddk..............',
  '........koyok.kooyk.............',
  '.......koyyok.koyyok............',
  '.......kkkkkk.kkkkkk............',
]
const cat = [
  '..kk.......kk.....', '..kwk.....kwk.....', '..kwwkkkkkwwk.....',
  '..kwpwwwwwpwk.....', '.kwwwwwwwwwwwk....', '.kwwkwwwkwwwwk.k..',
  '.kwwwwpwwwwwwkkgk.', '..kppwkwwppwkgwgk.', '...kwwwwwwwkwgwk..',
  '...kwwwwwwwwkggk..', '..kwwwwwwwwwwkk...', '..kwkwwwwkwwgk....',
  '..kwkwwwwkwwgk....', '...kkkkkkkkkk.....',
]
export function Sprite({ kind, className }: { kind:'hero'|'cat'; className?:string }) {
  const bitmap = kind === 'hero' ? hero : cat
  return <svg className={className} viewBox={kind === 'hero' ? '0 0 32 32' : '0 0 18 14'} aria-hidden="true" shapeRendering="crispEdges">
    {Object.entries(palette).map(([color, fill]) => <path key={color} fill={fill} d={bitmap.flatMap((row,y) => [...row].map((pixel,x) => pixel === color ? `M${x} ${y}h1v1h-1z` : '')).join('')}/>)}
    {kind === 'hero' && <><path className="blink" fill="#ffe0b3" d="M12 9h1v2h-1zM17 9h1v2h-1z"/><path className="cape" fill="#f26075" d="M2 24h3v2H2z"/><path className="typing" fill="#a9e7ff" d="M24 22h2v1h-2zM27 21h2v1h-2z"/><path className="wave" fill="#ffcb9b" stroke="#28213e" d="M23 16v-3l2-2 2 2v3l-2 2z"/></>}
    {kind === 'cat' && <>
      <path className="blink" fill="#fff9e9" d="M4 5h1v1H4zM8 5h1v1H8z"/>
      <path className="tail-tip" fill="#a69ab0" stroke="#28213e" strokeWidth=".75" d="M14 9h1V6h1v2l-1 2h-2z"/>
    </>}
  </svg>
}
