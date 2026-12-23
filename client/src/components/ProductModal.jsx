export default function ProductModal({ product: p, onAdd, onClose }) {
  return (
    <div className="backdrop" onClick={onClose}>
      <div className="modal" role="dialog" aria-label={p.title} onClick={(e) => e.stopPropagation()}>
        <button className="link" onClick={onClose}>Close</button>
        <img src={p.images[0]} alt={p.title} />
        <h2>{p.title}</h2>
        <p>{p.description}</p>
        <p>${p.price.toFixed(2)}, {p.discountPercentage}% off in cart. {p.stock} in stock.</p>
        <p>{p.shippingInformation}. {p.returnPolicy}.</p>
        <button disabled={!p.stock} onClick={() => onAdd(p.id)}>Add to cart</button>
      </div>
    </div>
  );
}
