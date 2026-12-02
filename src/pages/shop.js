// Shop page: search, category / price / rating filters, sorting and "load more".
import { mountLayout } from '../components/layout.js';
import { productCard } from '../components/productCard.js';
import { products, categories } from '../data/products.js';
import { $, esc, finalPrice } from '../utils/format.js';

const main = mountLayout();
const params = new URLSearchParams(location.search);
const PAGE_SIZE = 8;

// Filter state: starts from the URL (?q=, ?category=, ?deals=1)
const state = {
  q: params.get('q') || '', category: params.get('category') || 'All',
  min: '', max: '', rating: 0, sort: 'popular', deals: params.get('deals') === '1', shown: PAGE_SIZE,
};

const sorters = {
  popular: (a, b) => b.reviews - a.reviews,
  newest: (a, b) => b.createdAt - a.createdAt,
  'price-asc': (a, b) => finalPrice(a) - finalPrice(b),
  'price-desc': (a, b) => finalPrice(b) - finalPrice(a),
};

function filtered() {
  const min = state.min === '' ? 0 : +state.min;
  const max = state.max === '' ? Infinity : +state.max;
  return products
    .filter((p) => {
      const price = finalPrice(p);
      return (state.category === 'All' || p.category === state.category)
        && p.name.toLowerCase().includes(state.q.trim().toLowerCase())
        && price >= min && price <= max
        && p.rating >= state.rating
        && (!state.deals || p.salePrice);
    })
    .sort(sorters[state.sort]);
}

const label = 'mb-1 block text-sm font-medium';
main.innerHTML = `
<div class="container-x py-10">
  <h1 class="text-3xl font-bold">Shop</h1>
  <p id="count" aria-live="polite" class="mt-1 text-slate-500 dark:text-slate-400"></p>
  <div class="mt-8 grid gap-8 lg:grid-cols-[17rem_1fr]">
    <aside>
      <button id="filter-toggle" class="btn btn-outline mb-4 w-full lg:hidden" aria-expanded="false" aria-controls="filters">Show filters</button>
      <form id="filters" class="card hidden space-y-5 p-5 lg:block">
        <div><label for="f-q" class="${label}">Search</label><input id="f-q" type="search" placeholder="Product name…" value="${esc(state.q)}" class="input" /></div>
        <div><label for="f-cat" class="${label}">Category</label>
          <select id="f-cat" class="input"><option>All</option>${categories.map((c) => `<option>${c.name}</option>`).join('')}</select></div>
        <fieldset><legend class="${label}">Price range ($)</legend>
          <div class="flex gap-2"><input id="f-min" type="number" min="0" placeholder="Min" aria-label="Minimum price" class="input" /><input id="f-max" type="number" min="0" placeholder="Max" aria-label="Maximum price" class="input" /></div></fieldset>
        <div><label for="f-rating" class="${label}">Minimum rating</label>
          <select id="f-rating" class="input"><option value="0">Any rating</option><option value="4.5">4.5 stars &amp; up</option><option value="4">4 stars &amp; up</option><option value="3">3 stars &amp; up</option></select></div>
        <label class="flex items-center gap-2 text-sm"><input id="f-deals" type="checkbox" class="h-4 w-4 accent-brand" /> On sale only</label>
        <button type="button" id="f-reset" class="btn btn-outline w-full">Clear filters</button>
      </form>
    </aside>
    <section aria-label="Products">
      <div class="mb-4 flex justify-end">
        <label class="flex items-center gap-2 text-sm">Sort by
          <select id="f-sort" class="input w-auto">
            <option value="popular">Popularity</option><option value="newest">Newest</option>
            <option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option>
          </select></label>
      </div>
      <div id="grid" class="grid gap-6 min-[480px]:grid-cols-2 xl:grid-cols-3"></div>
      <div class="mt-10 text-center"><button id="more" class="btn btn-outline hidden">Load more</button></div>
    </section>
  </div>
</div>`;

function render() {
  const list = filtered();
  $('#count').textContent = `${list.length} product${list.length === 1 ? '' : 's'} found`;
  $('#grid').innerHTML = list.length
    ? list.slice(0, state.shown).map((p) => productCard(p)).join('')
    : '<p class="col-span-full rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-500">No products match your filters.</p>';
  $('#more').classList.toggle('hidden', state.shown >= list.length);
}

// Set initial control values, then wire every control to the state
$('#f-cat').value = state.category;
$('#f-deals').checked = state.deals;
const bind = (sel, key, parse = (v) => v) =>
  $(sel).addEventListener('input', (e) => {
    state[key] = parse(e.target.type === 'checkbox' ? e.target.checked : e.target.value);
    state.shown = PAGE_SIZE;
    render();
  });
bind('#f-q', 'q'); bind('#f-cat', 'category'); bind('#f-min', 'min'); bind('#f-max', 'max');
bind('#f-rating', 'rating', Number); bind('#f-sort', 'sort'); bind('#f-deals', 'deals');

$('#filters').addEventListener('submit', (e) => e.preventDefault());
$('#f-reset').addEventListener('click', () => {
  Object.assign(state, { q: '', category: 'All', min: '', max: '', rating: 0, deals: false, shown: PAGE_SIZE });
  $('#filters').reset(); $('#f-cat').value = 'All';
  render();
});
$('#more').addEventListener('click', () => { state.shown += PAGE_SIZE; render(); });
$('#filter-toggle').addEventListener('click', (e) => {
  const open = $('#filters').classList.toggle('hidden') === false;
  e.currentTarget.setAttribute('aria-expanded', String(open));
  e.currentTarget.textContent = open ? 'Hide filters' : 'Show filters';
});
render();
