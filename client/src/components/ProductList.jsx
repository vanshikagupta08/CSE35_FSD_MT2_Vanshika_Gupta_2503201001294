import ProductCard from './ProductCard';
export default function ProductList({ products, ...actions }) {
  if (!products.length) return <p>No products match. Try another word.</p>;
  return <div className="grid">{products.map((p) => <ProductCard key={p.id} product={p} {...actions} />)}</div>;
}
