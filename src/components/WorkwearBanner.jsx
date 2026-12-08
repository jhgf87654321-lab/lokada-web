import { useEffect, useState } from 'react'
import { WORKWEAR_BANNERS } from '../data'

/** lokada.xyz bannerStyle_11 carousel under the workwear nav */
export default function WorkwearBanner() {
  const slides = WORKWEAR_BANNERS
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (slides.length < 2) return undefined
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length)
    }, 4000)
    return () => window.clearInterval(timer)
  }, [slides.length])

  function go(delta) {
    setIndex((i) => (i + delta + slides.length) % slides.length)
  }

  return (
    <section className="ww-banner" aria-label="工服定制头图">
      <div className="ww-banner-stage">
        <div
          className="ww-banner-track"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((src, i) => (
            <div className="ww-banner-slide" key={src}>
              <img src={src} alt="" draggable={false} />
            </div>
          ))}
        </div>

        <button
          type="button"
          className="ww-banner-arrow ww-banner-arrow-left"
          aria-label="上一张"
          onClick={() => go(-1)}
        >
          ‹
        </button>
        <button
          type="button"
          className="ww-banner-arrow ww-banner-arrow-right"
          aria-label="下一张"
          onClick={() => go(1)}
        >
          ›
        </button>

        <div className="ww-banner-dots">
          {slides.map((src, i) => (
            <button
              key={src}
              type="button"
              className={`ww-banner-dot${i === index ? ' on' : ''}`}
              aria-label={`第 ${i + 1} 张`}
              aria-current={i === index}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
