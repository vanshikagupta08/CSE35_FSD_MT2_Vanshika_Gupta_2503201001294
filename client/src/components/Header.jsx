import SearchBar from './SearchBar';
export default function Header({ query, onSearch, count, onCart }) {
  return (
    <header>
      <h1>Corner Store</h1>
      <SearchBar value={query} onChange={onSearch} />
      <button className="cart-toggle" onClick={onCart}>Cart ({count})</button>
    </header>
  );
}
