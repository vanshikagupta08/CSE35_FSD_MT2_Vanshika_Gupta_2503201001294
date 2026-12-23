export default function ProductCard({ product: p, onAdd, onView }) {
  return (
    <article className="card">
      <button className="photo" onClick={() => onView(p.id)} aria-label={`View ${p.title}`}>
        <img src={p.thumbnail} alt="" loading="lazy" />
      </button>
      <h2>{p.title}</h2>
      <p><strong className="tag">${p.price.toFixed(2)}</strong> ★ {p.rating}</p>
      <button disabled={!p.stock} onClick={() => onAdd(p.id)}>{p.stock ? 'Add to cart' : 'Sold out'}</button>
    </article>
  );
}
