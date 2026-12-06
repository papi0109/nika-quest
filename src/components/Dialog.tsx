import { useEffect, useRef, type ReactNode } from 'react'

export type Message = { title:string; eyebrow:string; content:ReactNode }

export function Dialog({ message, onClose }: {message:Message; onClose:()=>void}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const element = ref.current
    const trigger = document.activeElement
    element?.showModal()
    return () => {
      element?.close()
      if (trigger instanceof HTMLElement) trigger.focus({preventScroll:true})
    }
  }, [])
  return <dialog ref={ref} aria-labelledby="dialog-title" className="dialog" onCancel={onClose} onClick={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <div className="dialog-content">
      <span className="eyebrow">{message.eyebrow}</span>
      <h2 id="dialog-title">{message.title}</h2>
      {message.content}
      <button className="pixel-button" autoFocus onClick={onClose}>閉じる <span aria-hidden="true">▾</span></button>
    </div>
  </dialog>
}
