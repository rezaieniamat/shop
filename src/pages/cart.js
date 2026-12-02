// Shopping cart: change quantity, remove items, live totals. Data is saved in localStorage.
import { mountLayout } from '../components/layout.js';
import { emptyState, toast, totalsRows } from '../components/ui.js';
import { cart } from '../utils/storage.js';
import { money, url, finalPrice, totals } from '../utils/format.js';

const main = mountLayout();

const row = ({ product: p, qty, total }) => `
  <li class="card flex gap-4 p-4">
    <a href="${url('product.html?id=' + p.id)}"><img src="${p.image}" alt="${p.name}" width="112" height="112" loading="lazy" class="h-24 w-24 rounded-xl object-cover sm:h-28 sm:w-28" /></a>
    <div class="flex min-w-0 flex-1 flex-col justify-between gap-3">
      <div class="flex justify-between gap-2">
        <div><h2 class="font-semibold"><a href="${url('product.html?id=' + p.id)}">${p.name}</a></h2><p class="text-sm text-slate-500 dark:text-slate-400">${money(finalPrice(p))} each</p></div>
        <p class="font-bold">${money(total)}</p>
      </div>
      <div class="flex items-center justify-between">
        <div class="inline-flex items-center rounded-lg border border-slate-300 dark:border-slate-700">
          <button data-dec="${p.id}" aria-label="Decrease quantity of ${p.name}" class="h-9 w-9">−</button>
          <span class="w-8 text-center text-sm font-semibold">${qty}</span>
          <button data-inc="${p.id}" aria-label="Increase quantity of ${p.name}" ${qty >= p.stock ? 'disabled' : ''} class="h-9 w-9 disabled:opacity-40">+</button>
        </div>
        <button data-remove="${p.id}" class="text-sm font-medium text-red-600 hover:underline">Remove</button>
      </div>
    </div>
  </li>`;

function render() {
  const lines = cart.lines();
  if (!lines.length) {
    main.innerHTML = emptyState('Your cart is empty', 'Looks like you have not added anything yet.', 'shop.html', 'Continue shopping');
    return;
  }
  const t = totals(lines);
  main.innerHTML = `
  <div class="container-x py-10">
    <h1 class="text-3xl font-bold">Shopping cart <span class="text-lg font-normal text-slate-500">(${t.count} item${t.count === 1 ? '' : 's'})</span></h1>
    <div class="mt-8 grid gap-8 lg:grid-cols-[1fr_22rem]">
      <ul class="space-y-4">${lines.map(row).join('')}</ul>
      <aside class="card h-fit space-y-3 p-6">
        <h2 class="text-lg font-bold">Order summary</h2>
        ${totalsRows(t)}
        <a href="${url('checkout.html')}" class="btn btn-primary w-full">Checkout</a>
        <a href="${url('shop.html')}" class="btn btn-outline w-full">Continue shopping</a>
        <p class="text-xs text-slate-500">Free shipping on orders over $50.</p>
      </aside>
    </div>
  </div>`;
}

// One delegated listener handles +, − and Remove for every row
main.addEventListener('click', (e) => {
  const b = e.target.closest('[data-inc],[data-dec],[data-remove]');
  if (!b) return;
  const id = +(b.dataset.inc ?? b.dataset.dec ?? b.dataset.remove);
  const qty = cart.get().find((i) => i.id === id)?.qty ?? 0;
  if (b.dataset.inc) cart.setQty(id, qty + 1);
  else if (b.dataset.dec) cart.setQty(id, qty - 1);
  else { cart.remove(id); toast('Item removed from cart'); }
});

window.addEventListener('store:change', render); // updates instantly on any change
render();
