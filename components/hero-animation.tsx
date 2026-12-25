"use client"

import { useEffect, useRef } from "react"

export function HeroAnimation() {
  const frameRef = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    const frame = frameRef.current
    const section = frame?.closest("section")
    if (!frame || !section) return

    let pointerInside = false
    let lastPosition: { x: number; y: number } | null = null

    const sendPointer = (position: { x: number; y: number } | null) => {
      frame.contentWindow?.postMessage(
        position
          ? { type: "hero-animation:pointer", ...position }
          : { type: "hero-animation:pointer", active: false },
        window.location.origin,
      )
    }

    const handlePointerMove = (event: PointerEvent) => {
      const sectionRect = section.getBoundingClientRect()
      const insideSection =
        event.clientX >= sectionRect.left &&
        event.clientX <= sectionRect.right &&
        event.clientY >= sectionRect.top &&
        event.clientY <= sectionRect.bottom

      if (!insideSection) {
        if (pointerInside) sendPointer(null)
        pointerInside = false
        lastPosition = null
        return
      }

      pointerInside = true
      const frameRect = frame.getBoundingClientRect()
      lastPosition = {
        x: Math.max(-1, Math.min(1, ((event.clientX - frameRect.left) / frameRect.width) * 2 - 1)),
        y: Math.max(-1, Math.min(1, ((event.clientY - frameRect.top) / frameRect.height) * 2 - 1)),
      }
      sendPointer(lastPosition)
    }

    const handlePointerLeave = () => {
      pointerInside = false
      lastPosition = null
      sendPointer(null)
    }

    const handleFrameLoad = () => {
      if (lastPosition) sendPointer(lastPosition)
    }

    window.addEventListener("pointermove", handlePointerMove)
    section.addEventListener("pointerleave", handlePointerLeave)
    frame.addEventListener("load", handleFrameLoad)

    return () => {
      window.removeEventListener("pointermove", handlePointerMove)
      section.removeEventListener("pointerleave", handlePointerLeave)
      frame.removeEventListener("load", handleFrameLoad)
    }
  }, [])

  return (
    <iframe
      ref={frameRef}
      src="/hero-animation.html?embed=1"
      title="Animasi website Lala Code Studio"
      className="hero-animation-frame pointer-events-none block aspect-[17/11] w-full border-0 lg:h-full lg:aspect-auto"
    />
  )
}