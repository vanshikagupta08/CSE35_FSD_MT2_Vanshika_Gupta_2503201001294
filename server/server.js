import express from 'express';
import products from './routes/products.js';
import cart from './routes/cart.js';
import { loadProducts } from './store.js';

const app = express();
app.use(express.json());
app.use('/products', products);
app.use('/cart', cart);

// Product photos also go through Express, so the browser never calls DummyJSON
app.get('/image', async (req, res, next) => {
  try {
    const url = new URL(String(req.query.path || ''), 'https://cdn.dummyjson.com');
    if (url.host !== 'cdn.dummyjson.com') return res.status(400).end();
    const r = await fetch(url);
    if (!r.ok) return res.status(404).end();
    res.type(r.headers.get('content-type')).set('Cache-Control', 'max-age=86400');
    res.send(Buffer.from(await r.arrayBuffer()));
  } catch (e) { next(e); }
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.status ? err.message : 'Server error' });
});

await loadProducts();
app.listen(5000, () => console.log('API on http://localhost:5000'));
