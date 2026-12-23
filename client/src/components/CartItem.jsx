export default function CartItem({ item: i, onUpdate, onRemove }) {
  return (
    <li>
      <img src={i.thumbnail} alt="" />
      <div>
        <p>{i.title}</p>
        <p>${i.lineTotal.toFixed(2)}</p>
        <button aria-label="Decrease quantity" disabled={i.quantity <= 1} onClick={() => onUpdate(i.id, i.quantity - 1)}>−</button>
        <span className="qty">{i.quantity}</span>
        <button aria-label="Increase quantity" disabled={i.quantity >= i.stock} onClick={() => onUpdate(i.id, i.quantity + 1)}>+</button>
        <button className="link" onClick={() => onRemove(i.id)}>Remove</button>
      </div>
    </li>
  );
}
