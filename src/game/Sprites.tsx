import adventurer from '../assets/glasses-adventurer.png'

const palette: Record<string,string> = {
  k:'#28213e', w:'#fff9e9', g:'#a69ab0', p:'#ff9fac',
}

const cat = [
  '..kk.......kk.....', '..kwk.....kwk.....', '..kwwkkkkkwwk.....',
  '..kwpwwwwwpwk.....', '.kwwwwwwwwwwwk....', '.kwwkwwwkwwwwk.k..',
  '.kwwwwpwwwwwwkkgk.', '..kppwkwwppwkgwgk.', '...kwwwwwwwkwgwk..',
  '...kwwwwwwwwkggk..', '..kwwwwwwwwwwkk...', '..kwkwwwwkwwgk....',
  '..kwkwwwwkwwgk....', '...kkkkkkkkkk.....',
]
export function Sprite({ kind, className }: { kind:'hero'|'face'|'cat'; className?:string }) {
  if (kind !== 'cat') {
    return <svg className={className} viewBox={kind === 'face' ? '21 0 38 35' : '0 0 80 80'} aria-hidden="true">
      <image href={adventurer} x="23" width="34" height="80" style={{imageRendering:'pixelated'}}/>
    </svg>
  }

  return <svg className={className} viewBox="0 0 18 14" aria-hidden="true" shapeRendering="crispEdges">
    {Object.entries(palette).map(([color, fill]) => <path key={color} fill={fill} d={cat.flatMap((row,y) => [...row].map((pixel,x) => pixel === color ? `M${x} ${y}h1v1h-1z` : '')).join('')}/>)}
    <path className="blink" fill="#fff9e9" d="M4 5h1v1H4zM8 5h1v1H8z"/>
    <path className="tail-tip" fill="#a69ab0" stroke="#28213e" strokeWidth=".75" d="M14 9h1V6h1v2l-1 2h-2z"/>
  </svg>
}
