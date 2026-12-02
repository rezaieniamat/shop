// DEMO checkout: validates the form and saves a fake order locally. No payment data is collected.
import { mountLayout } from '../components/layout.js';
import { emptyState, field, modal, toast, totalsRows } from '../components/ui.js';
import { cart, orders, user } from '../utils/storage.js';
import { validateForm, rules as r } from '../utils/validate.js';
import { money, url, totals } from '../utils/format.js';

const main = mountLayout();
const lines = cart.lines();
const t = totals(lines);
const u = user.get() || {};

if (!lines.length) {
  main.innerHTML = emptyState('Nothing to check out', 'Your cart is empty.', 'shop.html', 'Continue shopping');
} else {
  const pay = (value, text, checked = false) => `<label class="flex items-center gap-3 rounded-xl border border-slate-300 p-3 text-sm dark:border-slate-700"><input type="radio" name="payment" value="${value}" ${checked ? 'checked' : ''} class="accent-brand" />${text}</label>`;
  main.innerHTML = `
  <div class="container-x py-10">
    <h1 class="text-3xl font-bold">Checkout</h1>
    <p class="mt-3 rounded-xl bg-amber-50 p-3 text-sm text-amber-800 dark:bg-amber-500/10 dark:text-amber-300"><strong>Demo checkout.</strong> No payment details are collected and nothing is charged. To go live, connect a provider such as Stripe Checkout or PayPal in <code>src/pages/checkout.js</code>.</p>
    <div class="mt-8 grid gap-8 lg:grid-cols-[1fr_24rem]">
      <form id="checkout" novalidate class="card p-6">
        <h2 class="mb-4 text-lg font-bold">Contact and shipping</h2>
        <div class="grid gap-x-4 sm:grid-cols-2">
          ${field({ name: 'name', label: 'Full name', autocomplete: 'name', value: u.name })}
          ${field({ name: 'email', label: 'Email', type: 'email', autocomplete: 'email', value: u.email })}
          ${field({ name: 'phone', label: 'Phone number', type: 'tel', autocomplete: 'tel', value: u.phone })}
          ${field({ name: 'country', label: 'Country', autocomplete: 'country-name' })}
          ${field({ name: 'address', label: 'Shipping address', autocomplete: 'street-address', span: true })}
          ${field({ name: 'city', label: 'City', autocomplete: 'address-level2' })}
        </div>
        <h2 class="mb-3 mt-4 text-lg font-bold">Payment method (demo)</h2>
        <div class="grid gap-3 sm:grid-cols-3">${pay('card', 'Card', true)}${pay('paypal', 'PayPal')}${pay('cod', 'Cash on delivery')}</div>
        <button class="btn btn-primary mt-6 w-full">Place demo order</button>
      </form>
      <aside class="card h-fit space-y-3 p-6">
        <h2 class="text-lg font-bold">Order summary</h2>
        <ul class="space-y-2 text-sm">${lines.map((l) => `<li class="flex justify-between gap-3"><span>${l.qty} × ${l.product.name}</span><span>${money(l.total)}</span></li>`).join('')}</ul>
        <div class="space-y-3 border-t border-slate-200 pt-3 dark:border-slate-800">${totalsRows(t)}</div>
      </aside>
    </div>
  </div>`;

  document.getElementById('checkout').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    const ok = validateForm(f, {
      name: [r.required('Full name')], email: [r.email], phone: [r.phone],
      country: [r.required('Country')], address: [r.required('Address')], city: [r.required('City')],
    });
    if (!ok) return toast('Please fix the highlighted fields', 'error');

    const order = {
      id: 'LM-' + Date.now().toString().slice(-6), date: new Date().toISOString(), total: t.total,
      payment: f.elements.payment.value,
      items: lines.map((l) => ({ name: l.product.name, qty: l.qty, total: l.total })),
    };
    // BACKEND: send `order` to your server / payment provider here instead of saving locally.
    orders.add(order);
    cart.clear();
    modal({
      title: 'Demo order placed',
      html: `<p class="text-sm">Thank you! Your demo order number is <strong>${order.id}</strong> (${money(order.total)}).</p>
             <div class="mt-5 flex gap-3"><a href="${url('account.html#orders')}" class="btn btn-primary flex-1">Order history</a><a href="${url('shop.html')}" class="btn btn-outline flex-1">Keep shopping</a></div>`,
    });
  });
}
