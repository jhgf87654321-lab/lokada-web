import { Link, useParams } from 'react-router-dom'
import { PRODUCTS, SITE } from '../data'

export default function Product() {
  const { id } = useParams()
  const product = PRODUCTS.find((item) => item.id === id)

  if (!product) {
    return (
      <section className="section page">
        <h1>没有这条款式</h1>
        <Link to="/workwear">返回产品中心</Link>
      </section>
    )
  }

  return (
    <section className="section page">
      <Link to="/workwear">返回产品中心</Link>
      <div className="split product-detail">
        <img src={product.image} alt={product.name} />
        <div>
          <p className="eyebrow">{product.categories.join(' · ')}</p>
          <h1>{product.name}</h1>
          <p className="lead">如需打样或改版，直接联系我们。</p>
          <p className="contact-line">
            <a href={`tel:${SITE.phone}`}>{SITE.phone}</a>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
        </div>
      </div>
    </section>
  )
}
