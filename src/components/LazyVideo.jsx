import { useEffect, useRef, useState } from 'react'

/**
 * Defers network fetch until near viewport, shows poster immediately.
 * Helps mainland CN users who would otherwise wait on a 25–30MB Vercel download.
 */
export default function LazyVideo({
  src,
  poster,
  className,
  autoPlay = true,
  muted = true,
  loop = true,
  preload = 'metadata',
  rootMargin = '200px',
}) {
  const ref = useRef(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || !src) return undefined

    if (typeof IntersectionObserver === 'undefined') {
      setActive(true)
      return undefined
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true)
          io.disconnect()
        }
      },
      { rootMargin },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [src, rootMargin])

  useEffect(() => {
    if (!active || !autoPlay) return
    const el = ref.current
    if (!el) return
    const play = () => {
      el.play().catch(() => {})
    }
    if (el.readyState >= 2) play()
    else el.addEventListener('loadeddata', play, { once: true })
  }, [active, autoPlay])

  return (
    <video
      ref={ref}
      className={className}
      src={active ? src : undefined}
      poster={poster}
      muted={muted}
      loop={loop}
      playsInline
      preload={active ? preload : 'none'}
      controls={false}
    />
  )
}
