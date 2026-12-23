import CartItem from './CartItem';
import CartSummary from './CartSummary';
export default function Cart({ items, summary, update, remove, clear, open, onClose }) {
  return (
    <aside className={open ? 'cart open' : 'cart'}>
      <h2>Your cart</h2>
      <button className="link close" onClick={onClose}>Close</button>
      {!items.length ? <p>Your cart is empty. Add a product to start.</p> : (
        <>
          <ul>{items.map((i) => <CartItem key={i.id} item={i} onUpdate={update} onRemove={remove} />)}</ul>
          <CartSummary summary={summary} />
          <button className="link" onClick={clear}>Empty cart</button>
        </>
      )}
    </aside>
  );
}
