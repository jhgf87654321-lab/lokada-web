import { Link, NavLink } from 'react-router-dom'
import { NAV, SITE } from '../data'

/** Shared top nav for every page except home (matches 工服定制). */
export default function SiteNav() {
  return (
    <header className="ww-header">
      <Link to="/" className="ww-logo" aria-label={SITE.name}>
        <img src="/lokada-logo.png" alt="LOKADA" />
      </Link>
      <nav className="ww-nav" aria-label="主导航">
        <NavLink to="/" end>
          首页
        </NavLink>
        {NAV.map((item) =>
          item.href ? (
            <a key={item.label} href={item.href} target="_blank" rel="noreferrer">
              {item.label}
            </a>
          ) : (
            <NavLink key={item.to} to={item.to}>
              {item.label}
            </NavLink>
          ),
        )}
      </nav>
      <a className="ww-trial" href={SITE.toolUrl} target="_blank" rel="noreferrer">
        免费试用
      </a>
    </header>
  )
}
