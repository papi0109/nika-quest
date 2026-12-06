import { useEffect, useRef } from 'react'

const motes = Array.from({ length: 26 }, (_, index) => ({
  x: (index * 67 % 103) / 103,
  y: (index * 29 % 97) / 97,
  phase: index * 1.8,
}))

export function Particles({ motion }: {motion:boolean}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const element = canvas.current
    const ctx = element?.getContext('2d')
    if (!element || !ctx || !motion) return
    let frame = 0
    let last = 0
    const draw = (time:number) => {
      frame = requestAnimationFrame(draw)
      if (time - last < 45) return
      last = time
      const {width, height} = element
      ctx.clearRect(0, 0, width, height)
      for (const mote of motes) {
        const t = time / 1000
        const x = (mote.x * width + t * 4) % width
        const y = (mote.y * height + Math.sin(t + mote.phase) * 8)
        ctx.globalAlpha = (1 + Math.sin(t * 1.9 + mote.phase)) * .38
        ctx.fillStyle = mote.y > .55 ? '#ffc6e6' : '#fff8cc'
        ctx.fillRect(Math.floor(x),Math.floor(y),2,2)
      }
    }
    let visible = false
    const update = () => {
      cancelAnimationFrame(frame)
      if (visible && !document.hidden) frame = requestAnimationFrame(draw)
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update() })
    observer.observe(element)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
      cancelAnimationFrame(frame)
      ctx.clearRect(0,0,element.width,element.height)
    }
  }, [motion])
  return <canvas ref={canvas} width="520" height="235" aria-hidden="true" className="particles"/>
}
