import { Link } from 'react-router-dom'
import LazyVideo from '../components/LazyVideo'
import { HOME, SITE } from '../data'

/**
 * Hotspots from 1920×1080 video, mapped onto the cropped stage
 * (top 12px + right 8px removed → aspect 1912/1068).
 */
const COVER_LINKS = [
  { to: '/services', label: '产品开发服务', left: 5.62, width: 10.24, top: 0, height: 8.5 },
  { href: 'https://robot.lokada.xyz/', label: '机器人服装', left: 23.6, width: 8.54, top: 0, height: 8.5 },
  { to: '/workwear', label: '工服定制', left: 39.77, width: 7.03, top: 0, height: 8.5 },
  { href: 'https://nft01.tech/', label: '智能 Agent', left: 67.68, width: 8.54, top: 0, height: 8.5 },
  { to: '/about', label: '关于我们', left: 83.85, width: 7.03, top: 0, height: 8.5 },
  { to: HOME.heroCta.to, label: HOME.heroCta.label, left: 72.3, width: 26.11, top: 88.1, height: 6.3 },
]

function AdvantageRing({ value }) {
  const size = 120
  const stroke = 8
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference * (1 - Math.min(value, 100) / 100)

  return (
    <div className="home-adv-ring" aria-hidden>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          className="home-adv-ring-track"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={stroke}
        />
        <circle
          className="home-adv-ring-value"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <strong>{value}%</strong>
    </div>
  )
}

export default function Home() {
  const { advantages } = HOME

  return (
    <div className="home">
      <section className="home-cover" aria-label={SITE.name}>
        <div className="home-cover-stage">
          <LazyVideo
            className="home-cover-art"
            src={HOME.heroVideo}
            poster={HOME.heroPoster}
            eager
            preload="auto"
          />
          <nav className="home-cover-hotspots" aria-label="主导航">
            {COVER_LINKS.map((item) => {
              const style = {
                left: `${item.left}%`,
                width: `${item.width}%`,
                top: `${item.top}%`,
                height: `${item.height}%`,
              }
              if (item.href) {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className="home-cover-hotspot"
                    style={style}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {item.label}
                  </a>
                )
              }
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className="home-cover-hotspot"
                  style={style}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>
        </div>
      </section>

      <section className="home-advantages">
        <div className="home-advantages-inner">
          <h2>
            {advantages.titleBefore}
            <span>{advantages.titleAccent}</span>
            {advantages.titleAfter}
          </h2>
          <p className="home-advantages-lead">{advantages.lead}</p>
          <div className="home-advantages-grid">
            {advantages.items.map((item) => (
              <article key={item.title} className="home-adv-card">
                <AdvantageRing value={item.value} />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <a
        className="home-section-video"
        href="https://nft01.tech/"
        target="_blank"
        rel="noreferrer"
        aria-label="AI 赋能视频，前往 nft01.tech"
      >
        <LazyVideo
          className="home-section-video-art"
          src={HOME.sectionVideo}
          poster={HOME.sectionPoster}
          preload="auto"
          rootMargin="320px"
        />
      </a>

      <section className="home-visuals" aria-label="改变您的产品视觉效果">
        <div className="home-visuals-inner">
          <img
            className="home-visuals-art"
            src={HOME.visuals.image}
            alt="改变您的产品视觉效果：草图、参考、照片级成像"
          />
          <Link className="home-visuals-cta" to={HOME.visuals.cta.to}>
            {HOME.visuals.cta.label}
          </Link>
        </div>
      </section>

      {/* Mirror lokada.xyz layout_1750745869168 */}
      <section className="lk-cases">
        <h2 className="lk-cases-title">{HOME.casesTitle}</h2>
        <div className="lk-cases-media">
          <img src={HOME.casesGrid} alt="设计案例" />
        </div>
      </section>

      {/* Mirror lokada.xyz layout_1750750379225 */}
      <section className="lk-services">
        <div className="lk-services-panel">
          <p className="lk-services-text">{HOME.servicesPanel.text}</p>
          <div className="lk-services-video">
            <video
              src={HOME.servicesPanel.video}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
          </div>
        </div>
      </section>

      {/* Mirror lokada.xyz layout_1750750802919 */}
      <section className="lk-trust">
        <h2 className="lk-trust-title">{HOME.trust.title}</h2>
        <div className="lk-trust-logos">
          <img src={HOME.trust.logos} alt="" />
        </div>
        <div className="lk-demo-wrap">
          <div className="lk-demo-banner">
            <img src={HOME.demo.banner} alt="" />
          </div>
          <h2 className="lk-demo-title">
            {HOME.demo.title}
            <br />
            {HOME.demo.sub}
          </h2>
          <a className="lk-demo-btn" href={HOME.demo.cta.href || HOME.demo.cta.to}>
            {HOME.demo.cta.label}
          </a>
        </div>
      </section>

      {/* Mirror lokada.xyz comm_layout_footer */}
      <footer className="lk-footer">
        <div className="lk-footer-inner">
          <img className="lk-footer-logo" src={HOME.footer.logo} alt="LOKADA" />
          <p className="lk-footer-tagline">{HOME.footer.tagline}</p>
          <div className="lk-footer-social">
            {HOME.footer.social.map((item) =>
              item.href ? (
                <a key={item.src} href={item.href} target="_blank" rel="noreferrer">
                  <img src={item.src} alt={item.alt || ''} />
                </a>
              ) : (
                <span key={item.src}>
                  <img src={item.src} alt={item.alt || ''} />
                </span>
              ),
            )}
          </div>
          <img className="lk-footer-rule" src={HOME.footer.rule} alt="" />
          <div className="lk-footer-cols">
            <div className="lk-footer-links-left">
              <Link to="/about">关于我们</Link>
              <Link to="/contact">联系我们</Link>
            </div>
            <div className="lk-footer-links-right">
              <a href={SITE.legalPdf} target="_self">
                法律声明
              </a>
              <Link to="/privacy">隐私政策</Link>
            </div>
          </div>
          <p className="lk-footer-copy">Copyright © {new Date().getFullYear()} LOKADA. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  )
}
