const icons: Record<string,string> = {
  'arrow-up':'M12 20V5m-7 7 7-7 7 7',
  home:'M3 11l9-8 9 8h-3v9H6v-9z M10 20v-6h4v6',
  flask:'M9 3h6m-5 0v7l-5 7v3h14v-3l-5-7V3M8 14h8',
  sword:'M5 20l5-5m-4-4 7 7m-4-5 9-10h3v3L11 16',
  anvil:'M3 6h18v3l-5 4h-2v4l5 2v2H5v-2l5-2v-4H7L3 9z',
  moon:'M18 15a8 8 0 0 1-9-9l2-3A9 9 0 1 0 21 13z',
  server:'M4 4h16v7H4zM4 13h16v7H4zM7 7h1m-1 9h1m4-9h5m-5 9h5',
  code:'M4 5h16v12H4zM2 20h20m-13-12-3 3 3 3m6-6 3 3-3 3',
  cloud:'M5 18h14l3-3-3-4h-3l-3-5H8L5 11H3l-1 4z',
  gem:'M3 9l4-5h10l4 5-9 12zM3 9h18M8 9l4 12 4-12',
  wand:'M4 20 16 8m-3 0 3 3m4-9v5m-2-2h5M8 3v5M6 5h5',
  flag:'M5 22V3m0 1h14l-4 4 4 4H5',
  headset:'M4 14v-4l3-5h10l3 5v4M4 12H2v6h5v-6zm16 0h2v6h-5v-6zm0 6v3h-7',
  book:'M3 5h7l2 2 2-2h7v14h-7l-2 2-2-2H3zm9 2v14',
  crown:'M3 6l5 5 4-7 4 7 5-5-2 13H5zm2 10h14',
  chest:'M3 9l3-5h12l3 5v11H3zm0 3h18m-11-2h4v5h-4z',
  heart:'M3 5h6l3 3 3-3h6v8l-9 8-9-8z',
}
export function Icon({ name, className }: {name:string; className?:string}) {
  return <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="miter"><path d={icons[name] ?? icons.gem}/></svg>
}
