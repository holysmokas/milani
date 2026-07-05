import './ProductGrid.css'
import { products } from '../data/products.js'

export default function ProductGrid() {
  return (
    <section className="featured">
      <div className="featured-head">
        <h2 className="serif">Newly arrived</h2>
        <a href="#" className="link-dark">View all <span>&rarr;</span></a>
      </div>
      <div className="grid4">
        {products.map((p) => (
          <a href="#" className={`product ${p.tone}`} key={p.id}>
            <div className="ph"><span /></div>
            <div className="name serif">{p.name}</div>
            <div className="price">{p.price}</div>
          </a>
        ))}
      </div>
    </section>
  )
}
