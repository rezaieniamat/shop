// Product details page: gallery, price, stock, quantity, specs, reviews, related products.
import { mountLayout } from '../components/layout.js';
import { productCard } from '../components/productCard.js';
import { emptyState, toast } from '../components/ui.js';
import { icon, stars } from '../components/icons.js';
import { products, getProduct } from '../data/products.js';
import { cart, wishlist } from '../utils/storage.js';
import { money, url, $, $$, finalPrice, discountPct } from '../utils/format.js';

const main = mountLayout();
const p = getProduct(Number(new URLSearchParams(location.search).get('id')));

// Sample reviews: replace with your own data
const reviews = [
  ['Sophie M.', 5, 'Exactly as described and arrived quickly. Great quality for the price.'],
  ['Daniel K.', 4, 'Really happy with it. The packaging could be better, but the product is excellent.'],
  ['Aisha R.', 5, 'Bought one as a gift and ended up ordering another for myself.'],
];

if (!p) {
  document.title = 'Product not found | Lumora';
  main.innerHTML = emptyState('Product not found', 'We could not find that product.', 'shop.html', 'Back to shop');
} else {
  document.title = `${p.name} | Lumora`;
  document.querySelector('meta[name="description"]').content = p.description;
  const pct = discountPct(p);
  const [stockText, stockColor] = p.stock === 0 ? ['Out of stock', 'text-red-600']
    : p.stock <= 10 ? [`Only ${p.stock} left in stock`, 'text-amber-600'] : [`In stock (${p.stock} available)`, 'text-emerald-600'];
  const related = [...products.filter((x) => x.category === p.category && x.id !== p.id), ...products.filter((x) => x.category !== p.category)].slice(0, 4);

  main.innerHTML = `
  <div class="container-x py-10">
    <nav aria-label="Breadcrumb" class="mb-6 text-sm text-slate-500 dark:text-slate-400">
      <a href="${url('index.html')}">Home</a> / <a href="${url('shop.html?category=' + encodeURIComponent(p.category))}">${p.category}</a> / <span aria-current="page">${p.name}</span>
    </nav>
    <div class="grid gap-10 lg:grid-cols-2">
      <div>
        <img id="main-img" src="${p.gallery[0]}" alt="${p.name}" width="600" height="600" class="aspect-square w-full rounded-3xl object-cover" />
        <div class="mt-4 grid grid-cols-4 gap-3">
          ${p.gallery.map((g, i) => `<button data-thumb="${g}" aria-label="Show image ${i + 1}" class="overflow-hidden rounded-xl border-2 ${i ? 'border-transparent' : 'border-brand'}"><img src="${g}" alt="" width="150" height="150" loading="lazy" class="aspect-square w-full object-cover" /></button>`).join('')}
        </div>
      </div>
      <div>
        ${p.badge ? `<span class="rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-slate-900">${p.badge}</span>` : ''}
        <h1 class="mt-3 text-3xl font-extrabold">${p.name}</h1>
        <div class="mt-3 flex items-center gap-2 text-sm">${stars(p.rating)}<span>${p.rating} · ${p.reviews.toLocaleString()} reviews</span></div>
        <div class="mt-5 flex flex-wrap items-baseline gap-3">
          <span class="text-3xl font-extrabold">${money(finalPrice(p))}</span>
          ${pct ? `<span class="text-lg text-slate-400 line-through">${money(p.price)}</span><span class="rounded-full bg-emerald-100 px-2 py-0.5 text-sm font-semibold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">Save ${pct}%</span>` : ''}
        </div>
        <p class="mt-5 text-slate-600 dark:text-slate-300">${p.description}</p>
        <p class="mt-4 text-sm font-semibold ${stockColor}">${stockText}</p>
        <div class="mt-6 flex flex-wrap items-center gap-3">
          <div class="inline-flex items-center rounded-xl border border-slate-300 dark:border-slate-700">
            <button id="qty-dec" aria-label="Decrease quantity" class="h-11 w-11 text-lg">−</button>
            <span id="qty" aria-live="polite" class="w-10 text-center font-semibold">1</span>
            <button id="qty-inc" aria-label="Increase quantity" class="h-11 w-11 text-lg">+</button>
          </div>
          <button id="add" class="btn btn-primary flex-1 sm:flex-none" ${p.stock ? '' : 'disabled'}>${p.stock ? 'Add to cart' : 'Out of stock'}</button>
          <button data-wish="${p.id}" aria-pressed="${wishlist.has(p.id)}" class="btn btn-outline">${icon('heart')} Wishlist</button>
        </div>
        <ul class="mt-8 space-y-1 text-sm text-slate-500 dark:text-slate-400"><li>Free shipping on orders over $50</li><li>30-day free returns</li></ul>
      </div>
    </div>

    <div class="mt-16 grid gap-10 lg:grid-cols-2">
      <section><h2 class="text-xl font-bold">Specifications</h2>
        <dl class="card mt-4 divide-y divide-slate-200 px-5 dark:divide-slate-800">
          ${p.specs.map(([k, v]) => `<div class="flex justify-between py-3 text-sm"><dt class="text-slate-500 dark:text-slate-400">${k}</dt><dd class="font-medium">${v}</dd></div>`).join('')}
        </dl></section>
      <section><h2 class="text-xl font-bold">Customer reviews</h2>
        <div class="mt-4 space-y-4">
          ${reviews.map(([n, r, t]) => `<article class="card p-5">${stars(r)}<p class="mt-2 text-sm">${t}</p><p class="mt-2 text-xs font-semibold text-slate-500">${n}</p></article>`).join('')}
        </div></section>
    </div>

    <section class="mt-16"><h2 class="mb-6 text-xl font-bold">You may also like</h2>
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">${related.map((r) => productCard(r)).join('')}</div></section>
  </div>`;

  // Image gallery
  main.addEventListener('click', (e) => {
    const thumb = e.target.closest('[data-thumb]');
    if (!thumb) return;
    $('#main-img').src = thumb.dataset.thumb;
    $$('[data-thumb]').forEach((b) => { b.classList.toggle('border-brand', b === thumb); b.classList.toggle('border-transparent', b !== thumb); });
  });

  // Quantity selector + add to cart
  let qty = 1;
  const setQty = (n) => { qty = Math.max(1, Math.min(n, p.stock || 1)); $('#qty').textContent = qty; };
  $('#qty-dec').addEventListener('click', () => setQty(qty - 1));
  $('#qty-inc').addEventListener('click', () => setQty(qty + 1));
  $('#add').addEventListener('click', () => { cart.add(p.id, qty); toast(`${qty} × ${p.name} added to cart`); });
}
