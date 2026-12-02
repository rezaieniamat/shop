// Product card used on the home, shop, wishlist and product pages.
import { icon, stars } from './icons.js';
import { money, url, finalPrice, discountPct } from '../utils/format.js';
import { wishlist } from '../utils/storage.js';

// move=true shows "Move to cart" (used on the wishlist page).
export function productCard(p, { move = false } = {}) {
  const pct = discountPct(p);
  const href = url('product.html?id=' + p.id);
  const out = p.stock === 0;
  return `
  <article class="card group fade-up flex flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-lg">
    <div class="relative aspect-square overflow-hidden bg-slate-100 dark:bg-slate-800">
      <a href="${href}" tabindex="-1" aria-hidden="true">
        <img src="${p.image}" alt="${p.name}" width="600" height="600" loading="lazy" class="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
      </a>
      ${p.badge ? `<span class="absolute left-3 top-3 rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-slate-900">${p.badge}</span>` : ''}
      <button data-wish="${p.id}" aria-pressed="${wishlist.has(p.id)}" aria-label="Toggle wishlist for ${p.name}"
        class="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-600 shadow transition hover:text-rose-500 dark:bg-slate-900/90 dark:text-slate-300">${icon('heart')}</button>
    </div>
    <div class="flex flex-1 flex-col p-4">
      <p class="text-xs font-semibold uppercase tracking-wide text-brand dark:text-indigo-400">${p.category}</p>
      <h3 class="mt-1 font-semibold leading-snug"><a href="${href}" class="hover:text-brand dark:hover:text-indigo-400">${p.name}</a></h3>
      <div class="mt-2 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">${stars(p.rating)}<span>${p.rating} (${p.reviews.toLocaleString()})</span></div>
      <div class="mt-3 flex flex-wrap items-baseline gap-x-2">
        <span class="text-lg font-bold">${money(finalPrice(p))}</span>
        ${pct ? `<span class="text-sm text-slate-400 line-through">${money(p.price)}</span><span class="text-xs font-semibold text-emerald-600 dark:text-emerald-400">-${pct}%</span>` : ''}
      </div>
      <div class="mt-auto pt-4">
        <button ${move ? 'data-move' : 'data-add'}="${p.id}" ${out ? 'disabled' : ''} class="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-50">
          ${out ? 'Out of stock' : move ? 'Move to cart' : 'Add to cart'}
        </button>
      </div>
    </div>
  </article>`;
}
