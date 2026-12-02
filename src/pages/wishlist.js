// Wishlist: view, remove, and move items to the cart.
import { mountLayout } from '../components/layout.js';
import { productCard } from '../components/productCard.js';
import { emptyState } from '../components/ui.js';
import { getProduct } from '../data/products.js';
import { wishlist } from '../utils/storage.js';

const main = mountLayout();

function render() {
  const items = wishlist.get().map(getProduct).filter(Boolean);
  main.innerHTML = items.length
    ? `<div class="container-x py-10"><h1 class="text-3xl font-bold">My wishlist</h1>
        <div class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">${items.map((p) => productCard(p, { move: true })).join('')}</div></div>`
    : emptyState('Your wishlist is empty', 'Tap the heart on any product to save it here.', 'shop.html', 'Browse products');
}
window.addEventListener('store:change', render);
render();
