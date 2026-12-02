// Small helpers shared by every page.
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

// Builds links that work locally ("/") and on GitHub Pages ("/repo-name/").
export const url = (path = '') => import.meta.env.BASE_URL + path;

// Escape user-typed text before putting it into innerHTML.
export const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const fmt = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
export const money = (n) => fmt.format(n);

export const finalPrice = (p) => p.salePrice ?? p.price;
export const discountPct = (p) => (p.salePrice ? Math.round((1 - p.salePrice / p.price) * 100) : 0);

// Shipping rules: edit here
export const SHIPPING = { fee: 6.99, freeOver: 50 };

// lines = [{ product, qty, total }] -> count, subtotal, shipping, total
export function totals(lines) {
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const subtotal = lines.reduce((s, l) => s + l.total, 0);
  const shipping = count === 0 || subtotal >= SHIPPING.freeOver ? 0 : SHIPPING.fee;
  return { count, subtotal, shipping, total: subtotal + shipping };
}
