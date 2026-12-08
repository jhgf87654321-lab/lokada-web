import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { SITE } from '../data'
import SiteNav from './SiteNav'

const MIRROR_PATHS = ['/services', '/about']
const FULL_BLEED_PATHS = ['/services', '/workwear', '/about']

export default function Layout() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const isMirror = MIRROR_PATHS.includes(pathname)
  const isFullBleed = FULL_BLEED_PATHS.includes(pathname)

  return (
    <div
      className={`site${isHome ? ' site-home' : ''}${isMirror ? ' site-mirror' : ''}${isFullBleed ? ' site-fullbleed' : ''}`}
    >
      {!isHome && <SiteNav />}
      <main>
        <Outlet />
      </main>
      {!isFullBleed && !isHome && (
        <footer className="footer">
          <div>
            <strong>{SITE.name}</strong>
            <p>成衣开发 · 工服定制 · 数字时装</p>
          </div>
          <div>
            <a href={`tel:${SITE.phone}`}>{SITE.phone}</a>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </div>
          <div className="footer-links">
            <a href={SITE.legalPdf} target="_self">
              法律声明
            </a>
            <NavLink to="/privacy">隐私政策</NavLink>
            <NavLink to="/contact">联系我们</NavLink>
            <NavLink to="/about">关于我们</NavLink>
          </div>
          <p className="copy">© {new Date().getFullYear()} LOKADA</p>
        </footer>
      )}
    </div>
  )
}
