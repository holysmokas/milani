import './Editorial.css'

export default function Editorial() {
  return (
    <section className="editorial">
      <div className="edit-img" role="img" aria-label="Autumn editorial imagery" />
      <div className="edit-copy">
        <p className="eyebrow edit-eyebrow">The Autumn Edit</p>
        <h2 className="serif edit-title">
          Pieces that move between seasons, cities, and hours.
        </h2>
        <p className="edit-body">
          Considered silhouettes in tonal neutrals. Designed once, made to endure —
          the quiet foundation of a wardrobe that lasts a lifetime.
        </p>
        <a href="#" className="link-dark">Shop the edit <span>&rarr;</span></a>
      </div>
    </section>
  )
}
