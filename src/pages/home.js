// Homepage: hero, categories, featured, promo + countdown, best sellers, testimonials, newsletter.
import { mountLayout } from '../components/layout.js';
import { productCard } from '../components/productCard.js';
import { stars } from '../components/icons.js';
import { toast } from '../components/ui.js';
import { products, categories } from '../data/products.js';
import { isEmail } from '../utils/validate.js';
import { money, url, finalPrice } from '../utils/format.js';

const main = mountLayout();
const featured = products.filter((p) => p.featured).slice(0, 8);
const best = [...products].sort((a, b) => b.reviews - a.reviews).slice(0, 4);
const heroImgs = [0, 5, 11, 3].map((i) => products[i]);
const testimonials = [
  ['Sophie M.', 5, 'Fast delivery and the headphones sound incredible. The packaging was lovely too.'],
  ['Daniel K.', 5, 'Great quality for the price. Returns were painless when I needed a different size.'],
  ['Aisha R.', 4, 'Beautiful products and a super easy checkout. Will definitely order again.'],
];

const heading = (title, sub, href) => `
  <div class="mb-8 flex items-end justify-between gap-4">
    <div><h2 class="text-2xl font-bold sm:text-3xl">${title}</h2><p class="mt-1 text-slate-500 dark:text-slate-400">${sub}</p></div>
    ${href ? `<a href="${url(href)}" class="hidden shrink-0 text-sm font-semibold text-brand sm:block dark:text-indigo-400">View all →</a>` : ''}
  </div>`;

main.innerHTML = `
<!-- Hero -->
<section class="bg-linear-to-br from-indigo-600 via-violet-600 to-fuchsia-600 text-white">
  <div class="container-x grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
    <div class="fade-up">
      <span class="rounded-full bg-white/15 px-4 py-1.5 text-sm font-medium">Winter sale · up to 40% off</span>
      <h1 class="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">Everyday essentials, beautifully made.</h1>
      <p class="mt-5 max-w-xl text-lg text-indigo-100">Twenty handpicked products across tech, fashion, home and more, with free shipping over $50 and 30-day returns.</p>
      <div class="mt-8 flex flex-wrap gap-3">
        <a href="${url('shop.html')}" class="btn bg-white text-brand hover:bg-indigo-50">Shop now</a>
        <a href="${url('shop.html?deals=1')}" class="btn border border-white/40 hover:bg-white/10">View deals</a>
      </div>
    </div>
    <div class="grid grid-cols-2 gap-4">
      ${heroImgs.map((p) => `<a href="${url('product.html?id=' + p.id)}" class="even:translate-y-8"><img src="${p.image}" alt="${p.name}" width="600" height="600" class="aspect-square w-full rounded-3xl object-cover shadow-2xl" /></a>`).join('')}
    </div>
  </div>
</section>

<!-- Categories -->
<section class="container-x mt-16">
  ${heading('Shop by category', 'Find exactly what you need')}
  <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
    ${categories.map((c) => `
      <a href="${url('shop.html?category=' + encodeURIComponent(c.name))}" class="card group overflow-hidden text-center transition hover:-translate-y-1 hover:shadow-lg">
        <img src="${c.image}" alt="${c.name} category" width="600" height="600" loading="lazy" class="aspect-square w-full object-cover transition group-hover:scale-105" />
        <span class="block p-3 text-sm font-semibold">${c.name}</span>
      </a>`).join('')}
  </div>
</section>

<!-- Featured -->
<section class="container-x mt-20">
  ${heading('Featured products', 'Our team’s current favourites', 'shop.html')}
  <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">${featured.map((p) => productCard(p)).join('')}</div>
</section>

<!-- Promotions -->
<section class="container-x mt-20 grid gap-6 lg:grid-cols-3">
  <div class="rounded-3xl bg-slate-900 p-8 text-white lg:col-span-2 dark:bg-slate-800">
    <p class="text-sm font-semibold uppercase tracking-wider text-amber-400">Limited-time deal</p>
    <h2 class="mt-2 text-3xl font-extrabold">Flash sale ends tonight</h2>
    <p class="mt-2 text-slate-300">Save up to 40% on selected products. Prices reset at midnight.</p>
    <div id="countdown" role="timer" class="mt-6 flex gap-3"></div>
    <a href="${url('shop.html?deals=1')}" class="btn mt-6 bg-amber-400 text-slate-900 hover:bg-amber-300">Grab the deals</a>
  </div>
  <div class="grid gap-6">
    <div class="rounded-3xl bg-emerald-50 p-6 dark:bg-emerald-500/10"><h3 class="font-bold">Free shipping</h3><p class="mt-1 text-sm text-slate-600 dark:text-slate-300">On every order over $50.</p></div>
    <div class="rounded-3xl bg-amber-50 p-6 dark:bg-amber-500/10"><h3 class="font-bold">Seasonal picks</h3><p class="mt-1 text-sm text-slate-600 dark:text-slate-300">Cosy knits and outerwear for winter.</p>
      <a href="${url('shop.html?category=Fashion')}" class="mt-3 inline-block text-sm font-semibold text-brand dark:text-indigo-400">Shop Fashion →</a></div>
  </div>
</section>

<!-- Best sellers -->
<section class="container-x mt-20">
  ${heading('Best sellers', 'Most-reviewed products this season', 'shop.html')}
  <div class="grid gap-4 md:grid-cols-2">
    ${best.map((p, i) => `
      <div class="card flex items-center gap-4 p-3">
        <span class="w-8 text-center text-3xl font-black text-brand/30">${i + 1}</span>
        <img src="${p.image}" alt="${p.name}" width="96" height="96" loading="lazy" class="h-24 w-24 rounded-xl object-cover" />
        <div class="min-w-0 flex-1">
          <h3 class="truncate font-semibold"><a href="${url('product.html?id=' + p.id)}">${p.name}</a></h3>
          <div class="my-1">${stars(p.rating)}</div>
          <p class="font-bold">${money(finalPrice(p))}</p>
        </div>
        <button data-add="${p.id}" ${p.stock ? '' : 'disabled'} class="btn btn-primary px-4 disabled:opacity-50">Add</button>
      </div>`).join('')}
  </div>
</section>

<!-- Testimonials -->
<section class="container-x mt-20">
  ${heading('Loved by customers', 'Sample reviews: replace with your own')}
  <div class="grid gap-6 md:grid-cols-3">
    ${testimonials.map(([name, rating, text]) => `
      <figure class="card p-6">
        ${stars(rating)}
        <blockquote class="mt-4 text-slate-600 dark:text-slate-300">“${text}”</blockquote>
        <figcaption class="mt-4 text-sm font-semibold">${name}</figcaption>
      </figure>`).join('')}
  </div>
</section>

<!-- Newsletter (demo: nothing is sent or stored) -->
<section class="container-x mt-20">
  <div class="rounded-3xl bg-linear-to-r from-indigo-600 to-fuchsia-600 p-8 text-center text-white sm:p-12">
    <h2 class="text-3xl font-extrabold">Join the Lumora list</h2>
    <p class="mt-2 text-indigo-100">Get early access to sales and new arrivals. <span class="opacity-80">(Demo: your email is not sent or saved.)</span></p>
    <form id="newsletter" novalidate class="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row">
      <div class="flex-1 text-left">
        <label for="email" class="sr-only">Email address</label>
        <input id="email" name="email" type="email" placeholder="you@example.com" autocomplete="email" class="input" />
        <p id="nl-error" role="alert" class="mt-1 min-h-4 text-xs text-amber-200"></p>
      </div>
      <button class="btn self-start bg-white text-brand hover:bg-indigo-50">Subscribe</button>
    </form>
  </div>
</section>`;

// Countdown to midnight
const box = document.getElementById('countdown');
function tick() {
  const end = new Date(); end.setHours(24, 0, 0, 0);
  const s = Math.max(0, Math.floor((end - Date.now()) / 1000));
  box.innerHTML = [['Hours', Math.floor(s / 3600)], ['Mins', Math.floor(s / 60) % 60], ['Secs', s % 60]]
    .map(([l, v]) => `<div class="w-20 rounded-2xl bg-white/10 py-3 text-center"><div class="text-3xl font-bold tabular-nums">${String(v).padStart(2, '0')}</div><div class="text-xs text-slate-300">${l}</div></div>`).join('');
}
tick();
setInterval(tick, 1000);

// Newsletter validation
document.getElementById('newsletter').addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.target;
  const ok = isEmail(form.elements.email.value);
  document.getElementById('nl-error').textContent = ok ? '' : 'Please enter a valid email address.';
  if (ok) { form.reset(); toast('Thanks for subscribing! (demo: nothing was saved)'); }
});
