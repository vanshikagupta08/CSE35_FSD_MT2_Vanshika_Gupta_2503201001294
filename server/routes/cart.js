import { Router } from 'express';
import { cart, findProduct } from '../store.js';

const router = Router();
const fail = (status, message) => { throw Object.assign(new Error(message), { status }); };
const money = (cents) => cents / 100;

const items = () => [...cart].map(([id, quantity]) => {
  const p = findProduct(id);
  return { id, title: p.title, price: p.price, thumbnail: p.thumbnail, stock: p.stock,
    quantity, lineTotal: money(Math.round(p.price * 100) * quantity) };
});

function setQuantity(id, quantity) {
  const p = findProduct(id) || fail(404, 'Product not found');
  if (!Number.isInteger(quantity) || quantity < 1) fail(400, 'Quantity must be a whole number, 1 or more');
  if (quantity > p.stock) fail(409, `Only ${p.stock} in stock`);
  cart.set(p.id, quantity);
}

router.get('/summary', (req, res) => {
  let count = 0, subtotal = 0, discount = 0; // money in cents
  for (const [id, qty] of cart) {
    const p = findProduct(id);
    const line = Math.round(p.price * 100) * qty;
    count += qty;
    subtotal += line;
    discount += Math.round(line * p.discountPercentage / 100);
  }
  res.json({ count, subtotal: money(subtotal), discount: money(discount), total: money(subtotal - discount) });
});

router.get('/', (req, res) => res.json(items()));

router.post('/', (req, res) => {
  const id = Number(req.body?.productId);
  const add = req.body?.quantity ?? 1;
  if (!Number.isInteger(add) || add < 1) fail(400, 'Invalid quantity');
  setQuantity(id, (cart.get(id) || 0) + add);
  res.status(201).json(items());
});

router.put('/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!cart.has(id)) fail(404, 'Item not in cart');
  setQuantity(id, req.body?.quantity);
  res.json(items());
});

router.delete('/', (req, res) => { cart.clear(); res.json([]); });

router.delete('/:id', (req, res) => {
  if (!cart.delete(Number(req.params.id))) fail(404, 'Item not in cart');
  res.json(items());
});

export default router;
