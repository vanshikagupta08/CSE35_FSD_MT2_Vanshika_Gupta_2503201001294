export let products = [];
export const cart = new Map(); // productId -> quantity (in memory)

const local = (u) => '/api/image?path=' + encodeURIComponent(new URL(u).pathname);

export async function loadProducts() {
  const r = await fetch('https://dummyjson.com/products?limit=0'); // 0 = all
  if (!r.ok) throw new Error('Could not load products');
  const data = await r.json();
  products = data.products.map((p) => ({
    ...p, thumbnail: local(p.thumbnail), images: p.images.map(local),
    reviews: p.reviews.map(({ reviewerEmail, ...rest }) => rest),
  }));
}

export const findProduct = (id) => products.find((p) => p.id === Number(id));
