import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/pixelify-sans'
import './styles/main.css'
import town from './assets/town.webp'
import { Icon } from './components/Icon'
import { Dialog, type Message } from './components/Dialog'
import { Portfolio } from './sections/Portfolio'
import { House } from './game/House'
import { Sprite } from './game/Sprites'
import { Particles } from './game/Particles'
import { areas } from './data/content'
import { readLocal, visit, writeLocal, type AreaId } from './game/progress'

const motionKey = 'nika-quest:motion'
const chestKey = 'nika-quest:chest'

function App() {
  const [visited, setVisited] = useState<AreaId[]>([])
  const [motion, setMotion] = useState(() => readLocal(motionKey) !== 'off')
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [message, setMessage] = useState<Message | null>(null)
  const [target, setTarget] = useState(50)
  const [walking, setWalking] = useState(false)
  const [catBounce, setCatBounce] = useState(0)
  const [greeting, setGreeting] = useState(0)
  const [chest, setChest] = useState(() => readLocal(chestKey) === 'open')
  const [sceneVisible, setSceneVisible] = useState(true)
  const [showReturn, setShowReturn] = useState(false)
  const brand = useRef<HTMLAnchorElement>(null)
  const timer = useRef<number>(0)
  const scene = useRef<HTMLDivElement>(null)
  const animate = motion && !reduced
  const complete = visited.length === areas.length
  const exploredPercent = Math.round(100 * visited.length / areas.length)

  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setSceneVisible(entry.isIntersecting))
    if (scene.current) observer.observe(scene.current)
    return () => { observer.disconnect(); clearTimeout(timer.current) }
  }, [])
  useEffect(() => {
    const markHash = () => {
      const area = areas.find(item => '#' + item.id === location.hash)
      if (area) setVisited(current => visit(current,area.id))
    }
    const sectionObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const section = entry.target.closest('section')
        if (section) {
          section.classList.add('revealed')
          setVisited(current => visit(current,section.id as AreaId))
        }
      }
    }, {rootMargin:'-8% 0px -46% 0px'})
    const startExploring = () => {
      if (window.scrollY <= 0) return
      document.querySelectorAll('.section-title').forEach(heading => sectionObserver.observe(heading))
      window.removeEventListener('scroll',startExploring)
    }
    window.addEventListener('scroll',startExploring,{passive:true})
    startExploring()
    markHash()
    if (location.hash) requestAnimationFrame(() => areas.find(area => '#' + area.id === location.hash) && document.getElementById(location.hash.slice(1))?.scrollIntoView())
    window.addEventListener('hashchange',markHash)
    return () => {
      sectionObserver.disconnect()
      window.removeEventListener('scroll',startExploring)
      window.removeEventListener('hashchange',markHash)
    }
  }, [])
  useEffect(() => {
    const profile = document.getElementById('home')
    if (!profile) return
    let visible = false
    const update = () => {
      const atProfile = profile.getBoundingClientRect().top <= 24
      if (atProfile !== visible) {
        visible = atProfile
        setShowReturn(visible)
      }
    }
    update()
    window.addEventListener('scroll',update,{passive:true})
    window.addEventListener('resize',update)
    return () => {
      window.removeEventListener('scroll',update)
      window.removeEventListener('resize',update)
    }
  }, [])

  function returnToTop() {
    clearTimeout(timer.current)
    setWalking(false)
    if (location.hash !== '#top') history.pushState(null,'','#top')
    brand.current?.focus({preventScroll:true})
    window.scrollTo({top:0, behavior:animate ? 'smooth' : 'instant'})
  }

  function navigate(event:MouseEvent<HTMLAnchorElement>, id:AreaId, index:number) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    event.preventDefault()
    clearTimeout(timer.current)
    setTarget(index * 16 + 18)
    setWalking(animate)
    const go = () => {
      setWalking(false)
      if (location.hash !== '#' + id) history.pushState(null,'','#' + id)
      setVisited(current => visit(current,id))
      const section = document.getElementById(id)
      section?.focus({preventScroll:true})
      section?.scrollIntoView({behavior:animate ? 'smooth' : 'instant'})
    }
    if (animate) timer.current = window.setTimeout(go,220)
    else go()
  }

  return <div className={animate ? 'site' : 'site no-motion'}>
    <a href="#home" className="skip">プロフィールへ移動</a>
    <header className="topbar" id="top">
      <div className="topbar-inner">
        <a className="brand" href="#top" ref={brand}><span className="brand-icon"><Icon name="sword"/></span> NIKA QUEST</a>
        <div className="top-controls"><span className="status-tag"><i/> ADVENTURE LOG</span>
          <button className="motion-button" aria-pressed={animate} disabled={reduced} onClick={() => {
            setMotion(!motion)
            writeLocal(motionKey,motion ? 'off' : 'on')
          }}><span aria-hidden="true">{animate ? 'Ⅱ' : '▷'}</span> {animate ? 'モーション ON' : 'モーション OFF'}</button>
        </div>
      </div>
    </header>
    <main>
      <div className="world-shell">
        <div className={`scene ${sceneVisible ? '' : 'scene-paused'}`} ref={scene} style={{'--town':`url("${town}")`} as CSSProperties}>
          <Particles motion={animate}/>
          <svg aria-hidden="true" viewBox="0 0 50 16" className="cloud"><path fill="#e4fbff" d="M0 12h7V8h8V4h5V0h11v4h8v4h6v4h5v4H0z"/><path fill="#fff" d="M12 10h9V6h12v4h7v3H12z"/></svg>
          <div className="world-hud">
            <div className="hud-character"><Sprite kind="face"/><div><span>CURRENT JOB</span><strong>Engineering Manager</strong><div className="hud-vitals" aria-hidden="true"><span>♥ ♥ ♥</span><i/></div></div></div>
            <div className="progress" role="status" aria-label={`探索進捗 ${visited.length}/5`}><Icon name="gem"/><div><span>探索進捗</span><strong>{visited.length} / 5</strong></div></div>
          </div>
          <div className="hero-title">
            <div className="title-line"><Icon name="sword"/><h1>NIKA QUEST</h1><Icon name="flag"/></div>
            <p>Pixel Portfolio of Nika-san</p>
          </div>
          <div className={`party ${walking ? 'walking' : ''}`} style={{'--target':`${target}%`} as CSSProperties}>
            <button className="hero-button" aria-label="ニカさんに話しかける" onClick={() => {
              setGreeting(greeting + 1)
              openWelcome()
            }}><Sprite key={greeting} kind="hero" className={greeting ? 'hero-sprite jump' : 'hero-sprite'}/></button>
            <button className="cat-button" aria-label="白い猫をなでる" onClick={() => setCatBounce(catBounce + 1)}>
              <span key={catBounce} className={catBounce ? 'cat-react' : ''}><span className="heart-bubble" aria-hidden="true">♥</span><Sprite kind="cat" className="cat-sprite"/></span>
            </button>
          </div>
          <span className="water-shine" aria-hidden="true"/>
          <svg className="scenery-details" viewBox="0 0 240 30" aria-hidden="true" shapeRendering="crispEdges">
            <g className="meadow-flowers"><path fill="#367b60" d="M28 28v-8h-2v3h-2v-4h-2v-3h2v2h4v-3h2v5h2v-3h2v-2h2v5h-3v4h-3v4zM207 30v-6h-3v-6h2v4h2v-7h2v7h3v-3h2v7h-5v4z"/><path fill="#f77eba" d="M25 13h2v-2h4v2h2v4h-2v2h-4v-2h-2z"/><path fill="#fff19e" d="M28 14h2v2h-2zM207 13h4v4h-4z"/></g>
            <path fill="#39304e" d="M182 4h2v23h-2z"/>
            <path className="pennant" fill="#f27ea4" d="M184 4h10v2h5v3h-5v2h-10z"/>
            <path className="window-glow" fill="#fff19e" d="M13 10h2v3h-2zM218 11h2v3h-2z"/>
          </svg>
          <button className={`treasure ${chest ? 'treasure-open' : ''}`} aria-label={chest ? '発見した宝箱を見る' : '隠し宝箱を開ける'} onClick={() => {
            setChest(true)
            writeLocal(chestKey,'open')
            setMessage({title:'旅人のしおりを手に入れた！',eyebrow:'TREASURE FOUND',content:<p>寄り道の先で、新しい発見がありますように。白い猫もあなたの旅を応援しています。</p>})
          }}><Icon name="chest"/></button>
        </div>
        <nav className="village-nav" aria-label="街の建物">
          {areas.map((area,index) => <a key={area.id} href={`#${area.id}`} onClick={event => navigate(event,area.id,index)} aria-label={`${area.label} — ${area.name}`}>
            <House color={area.color} icon={area.icon}/><span className="house-sign">{area.label}</span><small>{area.name}</small>
          </a>)}
        </nav>
      </div>
      <div className="page-content">
        <button className={`welcome ${complete ? 'complete' : ''}`} onClick={openWelcome}>
          <span className="welcome-icon"><Icon name={complete ? 'crown' : 'flag'}/></span>
          <span><strong>{complete ? 'QUEST CLEAR!' : '冒険者の街へようこそ！'}</strong><small>{complete ? 'すべてのエリアを探索しました。' : '建物を選んで、ニカさんの冒険の記録を見ていこう。'}</small></span>
          <span className="welcome-arrow" aria-hidden="true">▾</span>
        </button>
        <Portfolio open={setMessage}/>
      </div>
    </main>
    <footer><span>NIKA QUEST</span><a href="#top">街の入口へ ↑</a></footer>
    {showReturn && <button type="button" className={`exploration-return ${complete ? 'exploration-return-complete' : ''}`}
      aria-label={`ページ上部へ戻る。探索進捗 ${exploredPercent}%（${visited.length}/${areas.length}）`}
      onClick={returnToTop}>
      <Icon name="arrow-up"/>
      <span className="exploration-return-copy" aria-hidden="true"><span>探索進捗</span><strong>{exploredPercent}%</strong></span>
      <span className="exploration-return-meter" aria-hidden="true" style={{'--explored':`${exploredPercent}%`} as CSSProperties}/>
    </button>}
    {message && <Dialog message={message} onClose={() => setMessage(null)}/>}
  </div>

  function openWelcome() {
    setMessage({ title:complete ? 'QUEST CLEAR!' : 'ようこそ、旅人さん！', eyebrow:'NIKA-SAN', content:<p>{complete ? 'すべてのエリアを探索しました。冒険の記録を読んでくれてありがとう！' : 'こんにちは、ニカさんです。街の建物から、スキルやこれまでのクエストをのぞいてみてください。'}</p> })
  }
}

const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
if (navigation?.type === 'reload') {
  history.scrollRestoration = 'manual'
  if (location.hash) history.replaceState(history.state,'',location.pathname + location.search)
  window.scrollTo(0,0)
}

createRoot(document.getElementById('root')!).render(<App/>)
