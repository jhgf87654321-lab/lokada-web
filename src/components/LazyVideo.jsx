import { useEffect, useRef, useState } from 'react'

/**
 * Mobile-safe background video:
 * - keeps layout height via CSS (caller) / poster
 * - sets muted + playsInline before play() (required by iOS)
 * - retries play on canplay / visibility / first tap
 */
export default function LazyVideo({
  src,
  poster,
  className,
  autoPlay = true,
  muted = true,
  loop = true,
  preload = 'auto',
  rootMargin = '240px',
  eager = false,
}) {
  const ref = useRef(null)
  const [active, setActive] = useState(Boolean(eager))

  useEffect(() => {
    if (eager) {
      setActive(true)
      return undefined
    }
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
      { rootMargin, threshold: 0.01 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [src, rootMargin, eager])

  useEffect(() => {
    const el = ref.current
    if (!el || !active || !src) return undefined

    el.muted = Boolean(muted)
    el.defaultMuted = Boolean(muted)
    el.playsInline = true
    el.setAttribute('playsinline', '')
    el.setAttribute('webkit-playsinline', '')
    el.setAttribute('x5-playsinline', '')
    el.setAttribute('x5-video-player-type', 'h5')
    el.setAttribute('x5-video-player-fullscreen', 'false')

    if (el.getAttribute('src') !== src) {
      el.src = src
    }
    el.load()

    let cancelled = false
    const tryPlay = () => {
      if (cancelled || !autoPlay) return
      el.muted = true
      const p = el.play()
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          // Autoplay blocked: unlock on first user gesture / visibility
        })
      }
    }

    const onReady = () => tryPlay()
    el.addEventListener('loadeddata', onReady)
    el.addEventListener('canplay', onReady)
    document.addEventListener('visibilitychange', tryPlay)
    window.addEventListener('touchstart', tryPlay, { once: true, passive: true })
    window.addEventListener('click', tryPlay, { once: true })

    tryPlay()

    return () => {
      cancelled = true
      el.removeEventListener('loadeddata', onReady)
      el.removeEventListener('canplay', onReady)
      document.removeEventListener('visibilitychange', tryPlay)
      window.removeEventListener('touchstart', tryPlay)
      window.removeEventListener('click', tryPlay)
    }
  }, [active, src, autoPlay, muted])

  return (
    <video
      ref={ref}
      className={className}
      poster={poster}
      muted={muted}
      loop={loop}
      autoPlay={autoPlay && active}
      playsInline
      preload={active ? preload : 'none'}
      controls={false}
      disablePictureInPicture
    />
  )
}
