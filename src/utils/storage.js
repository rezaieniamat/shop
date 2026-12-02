// All localStorage access lives here. Every write fires a "store:change" event
// so pages and the header badges can update immediately.
import { getProduct } from '../data/products.js';
import { finalPrice } from './format.js';

const CART = 'lumora_cart', WISH = 'lumora_wishlist', ORDERS = 'lumora_orders', USER = 'lumora_user';

const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};
const write = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage blocked or full */ }
  window.dispatchEvent(new Event('store:change'));
};

export const cart = {
  get: () => read(CART, []), // [{ id, qty }]
  add(id, qty = 1) {
    const items = cart.get();
    const stock = getProduct(id)?.stock ?? 0;
    const item = items.find((i) => i.id === id);
    if (item) item.qty = Math.min(item.qty + qty, stock);
    else items.push({ id, qty: Math.min(qty, stock) });
    write(CART, items);
  },
  setQty(id, qty) {
    const stock = getProduct(id)?.stock ?? 0;
    write(CART, cart.get().map((i) => (i.id === id ? { ...i, qty: Math.min(qty, stock) } : i)).filter((i) => i.qty > 0));
  },
  remove: (id) => write(CART, cart.get().filter((i) => i.id !== id)),
  clear: () => write(CART, []),
  count: () => cart.get().reduce((n, i) => n + i.qty, 0),
  // Cart items joined with product data and line totals
  lines: () => cart.get()
    .map((i) => ({ product: getProduct(i.id), qty: i.qty }))
    .filter((l) => l.product)
    .map((l) => ({ ...l, total: finalPrice(l.product) * l.qty })),
};

export const wishlist = {
  get: () => read(WISH, []), // [id, id, ...]
  has: (id) => wishlist.get().includes(id),
  toggle(id) {
    const ids = wishlist.get();
    const added = !ids.includes(id);
    write(WISH, added ? [...ids, id] : ids.filter((i) => i !== id));
    return added;
  },
  remove: (id) => write(WISH, wishlist.get().filter((i) => i !== id)),
};

export const orders = {
  get: () => read(ORDERS, []),
  add: (order) => write(ORDERS, [order, ...orders.get()]),
};

// DEMO user: a real site would keep the session on a server (cookie/JWT).
export const user = {
  get: () => read(USER, null),
  set: (u) => write(USER, u),
  clear() { localStorage.removeItem(USER); window.dispatchEvent(new Event('store:change')); },
};
