import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import WorkwearBanner from '../components/WorkwearBanner'
import { PRODUCTS, WORKWEAR_FILTERS } from '../data'

export default function Workwear() {
  const [category, setCategory] = useState('')

  const products = useMemo(() => {
    if (!category) return PRODUCTS
    return PRODUCTS.filter((item) => item.categories.includes(category))
  }, [category])

  return (
    <div className="ww-page">
      <WorkwearBanner />

      <section className="ww-main">
        <aside className="ww-filters">
          <p className="ww-filters-label">品类筛选</p>
          <button
            type="button"
            className={category === '' ? 'on' : ''}
            onClick={() => setCategory('')}
          >
            所有款式
          </button>
          {WORKWEAR_FILTERS.map((value) => (
            <button
              key={value}
              type="button"
              className={category === value ? 'on' : ''}
              onClick={() => setCategory(value)}
            >
              {value}
            </button>
          ))}
        </aside>

        <div className="ww-products">
          <h1>产品中心</h1>
          <div className="ww-grid">
            {products.map((item) => (
              <Link key={item.id} to={`/workwear/${item.id}`} className="ww-card">
                <div className="ww-card-media">
                  <img src={item.image} alt={item.name} loading="eager" />
                </div>
                <h3>{item.name}</h3>
              </Link>
            ))}
          </div>
          {products.length === 0 && <p className="ww-empty">这个品类下还没有款式。</p>}
        </div>
      </section>
    </div>
  )
}
