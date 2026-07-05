import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <p className="eyebrow hero-eyebrow">Autumn / Winter 2026</p>
        <h1 className="serif hero-title">MILANI</h1>
        <div className="hero-foot">
          <p className="hero-tag">
            A wardrobe built to outlive its season — cut from Italian wool, finished by hand.
          </p>
          <a href="#" className="cta">
            Discover the collection <span className="arrow">&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  )
}
