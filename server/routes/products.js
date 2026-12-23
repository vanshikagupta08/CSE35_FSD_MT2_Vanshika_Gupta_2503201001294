import { Router } from 'express';
import { products, findProduct } from '../store.js';

const router = Router();

router.get('/', (req, res) => res.json(products));

// Must be declared before /:id, or "search" is read as an id
router.get('/search', (req, res) => {
  const q = String(req.query.q || '').trim().toLowerCase();
  res.json(products.filter((p) =>
    [p.title, p.description, p.category, p.brand, ...p.tags]
      .some((v) => v?.toLowerCase().includes(q))));
});

router.get('/:id', (req, res) => {
  const p = findProduct(req.params.id);
  p ? res.json(p) : res.status(404).json({ message: 'Product not found' });
});

export default router;
