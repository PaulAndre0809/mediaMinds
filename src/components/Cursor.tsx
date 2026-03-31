import { useEffect, useRef, useState } from 'react'

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const mouseRef = useRef({ x: 0, y: 0 })
  const ringPosRef = useRef({ x: 0, y: 0 })
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX
      mouseRef.current.y = e.clientY
      if (dotRef.current) {
        dotRef.current.style.left = mouseRef.current.x + 'px'
        dotRef.current.style.top = mouseRef.current.y + 'px'
      }
    }

    let frameId = 0
    const loop = () => {
      ringPosRef.current.x += (mouseRef.current.x - ringPosRef.current.x) * 0.13
      ringPosRef.current.y += (mouseRef.current.y - ringPosRef.current.y) * 0.13
      if (ringRef.current) {
        ringRef.current.style.left = ringPosRef.current.x + 'px'
        ringRef.current.style.top = ringPosRef.current.y + 'px'
      }
      frameId = requestAnimationFrame(loop)
    }
    loop()
    window.addEventListener('mousemove', move)

    const over = () => setHovering(true)
    const out = () => setHovering(false)
    const els = document.querySelectorAll('a, button, [data-hover]')
    els.forEach(el => {
      el.addEventListener('mouseenter', over)
      el.addEventListener('mouseleave', out)
    })

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('mousemove', move)
      els.forEach(el => {
        el.removeEventListener('mouseenter', over)
        el.removeEventListener('mouseleave', out)
      })
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className={`cursor-dot ${hovering ? 'hover' : ''}`} />
      <div ref={ringRef} className={`cursor-ring ${hovering ? 'hover' : ''}`} />
    </>
  )
}