// Shared page shell: header, footer, theme toggle, mobile menu, badges and global click actions
// (add to cart, wishlist heart, footer support dialogs).
import '../styles/main.css';
import { icon } from './icons.js';
import { modal, toast } from './ui.js';
import { cart, wishlist } from '../utils/storage.js';
import { getProduct } from '../data/products.js';
import { url, $, $$ } from '../utils/format.js';

const NAV = [['Home', 'index.html'], ['Shop', 'shop.html'], ['Deals', 'shop.html?deals=1'], ['Contact', 'index.html#contact']];
const SUPPORT = {
  'Shipping info': 'Free standard shipping on orders over $50, otherwise a flat $6.99. Delivery takes 3–5 business days.',
  'Returns': 'Return unworn items within 30 days of delivery for a full refund.',
  'FAQ': 'Lumora is a demo store: orders, payments and accounts are simulated in your browser.',
};
const SOCIAL = [['Instagram', 'IG', 'https://instagram.com'], ['X', 'X', 'https://x.com'], ['Facebook', 'FB', 'https://facebook.com'], ['YouTube', 'YT', 'https://youtube.com']];

const iconBtn = 'relative inline-flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-slate-100 dark:hover:bg-slate-800';
const badge = (attr) => `<span ${attr} class="absolute -right-0.5 -top-0.5 hidden min-w-5 rounded-full bg-brand px-1 text-center text-[11px] font-bold leading-5 text-white"></span>`;
const link = 'hover:text-brand dark:hover:text-indigo-400';

// Search is a plain GET form: shop.html?q=... (shop.js reads the "q" parameter)
const searchForm = (cls) => `
  <form action="${url('shop.html')}" role="search" class="relative ${cls}">
    <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">${icon('search', 'h-4 w-4')}</span>
    <input name="q" type="search" aria-label="Search products" placeholder="Search products…" class="input rounded-full pl-10" />
  </form>`;

const header = `
<header class="sticky top-0 z-50 border-b border-slate-200 bg-white/85 backdrop-blur dark:border-slate-800 dark:bg-slate-950/85">
  <div class="container-x flex h-16 items-center gap-4">
    <a href="${url('index.html')}" class="flex items-center gap-2 text-xl font-extrabold">
      <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white">L</span>Lumora
    </a>
    <nav aria-label="Main" class="ml-6 hidden gap-6 text-sm font-medium lg:flex">
      ${NAV.map(([t, h]) => `<a href="${url(h)}" class="${link}">${t}</a>`).join('')}
    </nav>
    ${searchForm('hidden max-w-md flex-1 md:block')}
    <div class="ml-auto flex items-center gap-1">
      <button id="theme-toggle" class="${iconBtn}" aria-label="Toggle dark mode">
        <span class="dark:hidden">${icon('moon')}</span><span class="hidden dark:inline">${icon('sun')}</span>
      </button>
      <a href="${url('wishlist.html')}" class="${iconBtn}" aria-label="Wishlist">${icon('heart')}${badge('data-wish-count')}</a>
      <a href="${url('cart.html')}" class="${iconBtn}" aria-label="Shopping cart">${icon('cart')}${badge('data-cart-count')}</a>
      <a href="${url('account.html')}" class="${iconBtn} hidden sm:inline-flex" aria-label="My account">${icon('user')}</a>
      <button id="menu-btn" class="${iconBtn} lg:hidden" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu">${icon('menu')}</button>
    </div>
  </div>
  <div id="mobile-menu" class="hidden border-t border-slate-200 lg:hidden dark:border-slate-800">
    <div class="container-x space-y-4 py-4">
      ${searchForm('md:hidden')}
      <nav aria-label="Mobile" class="grid gap-1 text-sm font-medium">
        ${[...NAV, ['My account', 'account.html']].map(([t, h]) => `<a href="${url(h)}" class="rounded-lg px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800">${t}</a>`).join('')}
      </nav>
    </div>
  </div>
</header>`;

const footer = `
<footer id="contact" class="mt-20 border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900">
  <div class="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
    <div>
      <p class="text-xl font-extrabold">Lumora</p>
      <p class="mt-3 text-sm text-slate-600 dark:text-slate-400">Thoughtfully designed essentials for everyday life. A demo store built with HTML, Tailwind CSS and Vanilla JavaScript.</p>
      <div class="mt-4 flex gap-2">
        ${SOCIAL.map(([n, s, h]) => `<a href="${h}" target="_blank" rel="noopener" aria-label="${n}" class="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 text-xs font-bold hover:bg-brand hover:text-white dark:border-slate-700">${s}</a>`).join('')}
      </div>
    </div>
    <div>
      <h2 class="font-semibold">Quick links</h2>
      <ul class="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
        ${[...NAV.slice(0, 3), ['Wishlist', 'wishlist.html'], ['My account', 'account.html']].map(([t, h]) => `<li><a href="${url(h)}" class="${link}">${t}</a></li>`).join('')}
      </ul>
    </div>
    <div>
      <h2 class="font-semibold">Customer support</h2>
      <ul class="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-400">
        ${Object.keys(SUPPORT).map((k) => `<li><button data-support="${k}" class="${link}">${k}</button></li>`).join('')}
        <li><a href="${url('account.html#orders')}" class="${link}">Order history</a></li>
      </ul>
    </div>
    <div>
      <h2 class="font-semibold">Contact</h2>
      <address class="mt-3 space-y-2 text-sm not-italic text-slate-600 dark:text-slate-400">
        <p><a href="mailto:hello@lumora.example" class="${link}">hello@lumora.example</a></p>
        <p>+1 (555) 010-0199</p>
        <p>123 Market Street<br />Springfield, USA</p>
      </address>
    </div>
  </div>
  <p class="border-t border-slate-200 py-5 text-center text-xs text-slate-500 dark:border-slate-800">© ${new Date().getFullYear()} Lumora. Demo project: not a real store.</p>
</footer>`;

function updateBadges() {
  const set = (sel, n) => $$(sel).forEach((el) => { el.textContent = n; el.classList.toggle('hidden', n === 0); });
  set('[data-cart-count]', cart.count());
  set('[data-wish-count]', wishlist.get().length);
}

// Click handling for buttons that appear on many pages (event delegation)
function onGlobalClick(e) {
  const add = e.target.closest('[data-add]');
  if (add) {
    const p = getProduct(+add.dataset.add);
    cart.add(p.id);
    return toast(`${p.name} added to cart`);
  }
  const move = e.target.closest('[data-move]');
  if (move) {
    const p = getProduct(+move.dataset.move);
    cart.add(p.id);
    wishlist.remove(p.id);
    return toast(`${p.name} moved to cart`);
  }
  const wish = e.target.closest('[data-wish]');
  if (wish) {
    const id = +wish.dataset.wish;
    const on = wishlist.toggle(id);
    $$(`[data-wish="${id}"]`).forEach((b) => b.setAttribute('aria-pressed', String(on)));
    return toast(on ? 'Added to wishlist' : 'Removed from wishlist');
  }
  const support = e.target.closest('[data-support]');
  if (support) {
    const k = support.dataset.support;
    modal({ title: k, html: `<p class="text-sm text-slate-600 dark:text-slate-300">${SUPPORT[k]}</p>` });
  }
}

// Builds the page shell inside #app and returns the <main> element for the page to fill.
export function mountLayout() {
  document.getElementById('app').innerHTML = `
    <a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
    <div class="bg-brand px-4 py-2 text-center text-xs font-medium text-white">Demo store: no real orders, payments or accounts. Free shipping over $50.</div>
    ${header}
    <main id="main" tabindex="-1" class="min-h-[60vh] outline-none"></main>
    ${footer}`;

  $('#theme-toggle').addEventListener('click', () => {
    const dark = document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  });
  const btn = $('#menu-btn'), menu = $('#mobile-menu');
  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('hidden') === false;
    btn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', onGlobalClick);
  window.addEventListener('store:change', updateBadges);
  window.addEventListener('storage', updateBadges); // other browser tabs
  updateBadges();
  return $('#main');
}
