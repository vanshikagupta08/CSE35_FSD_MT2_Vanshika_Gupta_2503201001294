export default function CartSummary({ summary: s }) {
  return (
    <dl>
      <dt>Subtotal ({s.count} items)</dt><dd>${s.subtotal.toFixed(2)}</dd>
      <dt>Discount</dt><dd>−${s.discount.toFixed(2)}</dd>
      <dt><b>Total</b></dt><dd><b>${s.total.toFixed(2)}</b></dd>
    </dl>
  );
}
