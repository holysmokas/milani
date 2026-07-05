import './CategoryTrio.css'
import { categories } from '../data/products.js'

export default function CategoryTrio() {
  return (
    <section className="trio">
      {categories.map((cat) => (
        <a href="#" className={`cat ${cat.tone}`} key={cat.num}>
          <div className="fill" />
          <div className="cat-label">
            <div className="num">{cat.num}</div>
            <h3 className="serif">{cat.name}</h3>
          </div>
        </a>
      ))}
    </section>
  )
}
