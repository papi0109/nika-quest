import adventurer from '../assets/glasses-adventurer.png'

export function Sprite({ kind, className }: { kind:'hero'|'face'|'cat'; className?:string }) {
  if (kind !== 'cat') {
    return <svg className={className} viewBox={kind === 'face' ? '21 0 38 35' : '0 0 80 80'} aria-hidden="true">
      <image href={adventurer} x="23" width="34" height="80" style={{imageRendering:'pixelated'}}/>
      {className?.includes('hero-sprite') && <g className="hero-blink" shapeRendering="crispEdges">
        <path fill="#eebf91" d="M36 15h3v4h-3zM43 15h3v4h-3z"/>
        <path fill="#513449" d="M36 17h3v1h-3zM43 17h3v1h-3z"/>
      </g>}
    </svg>
  }

  return <svg className={className} viewBox="0 0 36 30" aria-hidden="true" shapeRendering="crispEdges">
    <g className="cat-tail">
      <path fill="#362840" d="M23 26v-6h4v-2h2v-4h-1V9h1V7h4v2h2v8h-1v4h-2v3h-3v2z"/>
      <path fill="#b9afc9" d="M25 24v-3h3v-2h2v-4h1v-3h-1V9h2v2h1v6h-1v4h-2v2h-3v1z"/>
      <path fill="#fff4e8" d="M28 21v-2h2v-4h1v-3h-1v-2h2v6h-1v3h-1v2z"/>
    </g>
    <path fill="#362840" d="M6 2h3v1h2v2h2v2h6V5h2V3h2V2h3v2h1v7h1v3h1v5h-2v2h2v6h-1v2h-4v1H10v-1H7v-3h1v-3h2v-3H7v-1H5v-2H4v-5h1V5h1z"/>
    <path fill="#b9afc9" d="M7 4h2v1h2v2h2v2h6V7h2V5h2V4h2v7h1v3h1v4h-2v2h-2v1h3v2h1v4h-3v1H10v-1H9v-2h1v-2h2v-4H9v-1H7v-2H6v-4h1z"/>
    <path fill="#e4dce5" d="M8 5h1v1h2v2h2v1h6V8h2V6h2V5h1v7h2v5h-2v2h-4v2h4v2h1v3h-2v1H11v-1h-1v-1h1v-2h2v-4H9v-2H7v-5h1z"/>
    <path fill="#fff8e9" d="M10 9h3v1h6V9h4v3h2v4h-2v2h-4v1h-5v-1h-4v-1H8v-4h2zm4 11h5v2h2v3h-2v2h-3v-1h-3v-2h1z"/>
    <path fill="#dd8f9f" d="M8 6h1v1h2v2H8zm14 1h1V6h1v4h-3V8h1zM15 15h3v1h-1v1h-1v-1h-1z"/>
    <path fill="#f2afb0" d="M9 15h3v1H9zm11 0h3v1h-3z"/>
    <path fill="#7d6380" d="M7 15h2v1H7zm0 2h3v1H7zm16 0h3v1h-3zm1-2h2v1h-2zM13 25h1v2h-1zm7-1h1v3h-1zM15 17h1v1h-1zm2 0h1v1h-1z"/>
    <path className="cat-eyes" fill="#362840" d="M11 12h2v2h-2zm9 0h2v2h-2z"/>
    <path className="cat-blink" fill="#362840" d="M11 13h3v1h-3zm8 0h3v1h-3z"/>
  </svg>
}
