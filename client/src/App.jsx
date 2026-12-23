import { useEffect, useState } from 'react';
import { api } from './api';
import { useCart } from './useCart';
import Header from './components/Header';
import ProductList from './components/ProductList';
import ProductModal from './components/ProductModal';
import Cart from './components/Cart';

export default function App() {
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);
  const [open, setOpen] = useState(false);
  const cart = useCart(setError);

  useEffect(() => {
    let stale = false; // ignore responses for an older search
    setLoading(true);
    const timer = setTimeout(async () => {
      try {
        const data = query.trim() ? await api.search(query.trim()) : await api.products();
        if (!stale) setProducts(data);
      } catch (e) { if (!stale) setError(e.message); }
      if (!stale) setLoading(false);
    }, 300);
    return () => { stale = true; clearTimeout(timer); };
  }, [query]);

  const view = (id) => api.product(id).then(setSelected).catch((e) => setError(e.message));

  return (
    <>
      <Header query={query} onSearch={setQuery} count={cart.summary.count} onCart={() => setOpen(!open)} />
      {error && <p className="error" role="alert">{error}</p>}
      <div className="layout">
        <main>
          {loading ? <p>Loading products…</p>
            : <ProductList products={products} onAdd={cart.add} onView={view} />}
        </main>
        <Cart {...cart} open={open} onClose={() => setOpen(false)} />
      </div>
      {selected && <ProductModal product={selected} onAdd={cart.add} onClose={() => setSelected(null)} />}
    </>
  );
}
