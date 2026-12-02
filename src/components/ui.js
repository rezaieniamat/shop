// Reusable UI pieces: toast, modal, form field, empty state, totals rows.
import { url, money, esc } from '../utils/format.js';

export function toast(message, type = 'success') {
  let box = document.getElementById('toasts');
  if (!box) {
    box = document.createElement('div');
    box.id = 'toasts';
    box.setAttribute('aria-live', 'polite');
    box.className = 'fixed bottom-4 right-4 z-[100] flex max-w-[90vw] flex-col gap-2';
    document.body.append(box);
  }
  const el = document.createElement('div');
  el.className = `fade-up rounded-xl px-4 py-3 text-sm font-medium text-white shadow-lg ${type === 'error' ? 'bg-red-600' : 'bg-slate-900 dark:bg-brand'}`;
  el.textContent = message;
  box.append(el);
  setTimeout(() => el.remove(), 3200);
}

// Opens a modal dialog. Closes on Escape, backdrop click or the × button.
export function modal({ title, html }) {
  const wrap = document.createElement('div');
  wrap.className = 'fixed inset-0 z-[90] flex items-center justify-center bg-black/50 p-4';
  wrap.innerHTML = `
    <div role="dialog" aria-modal="true" aria-label="${title}" class="card fade-up w-full max-w-md p-6">
      <div class="mb-3 flex items-start justify-between gap-4">
        <h2 class="text-lg font-bold">${title}</h2>
        <button data-close aria-label="Close dialog" class="text-2xl leading-none text-slate-500 hover:text-slate-900 dark:hover:text-white">×</button>
      </div>${html}
    </div>`;
  const close = () => { wrap.remove(); document.removeEventListener('keydown', onKey); };
  const onKey = (e) => e.key === 'Escape' && close();
  wrap.addEventListener('click', (e) => { if (e.target === wrap || e.target.closest('[data-close]')) close(); });
  document.addEventListener('keydown', onKey);
  document.body.append(wrap);
  wrap.querySelector('button').focus();
  return { close };
}

// Labelled input with an error slot used by validateForm()
export const field = ({ name, label, type = 'text', autocomplete = 'on', value = '', span = false }) => `
  <div class="${span ? 'sm:col-span-2' : ''}">
    <label for="${name}" class="mb-1 block text-sm font-medium">${label}</label>
    <input id="${name}" name="${name}" type="${type}" autocomplete="${autocomplete}" value="${esc(value)}" class="input" />
    <p data-error-for="${name}" role="alert" class="mt-1 min-h-4 text-xs text-red-500"></p>
  </div>`;

export const emptyState = (title, text, href, label) => `
  <div class="container-x py-24 text-center">
    <h1 class="text-2xl font-bold">${title}</h1>
    <p class="mx-auto mt-2 max-w-md text-slate-500 dark:text-slate-400">${text}</p>
    <a href="${url(href)}" class="btn btn-primary mt-6">${label}</a>
  </div>`;

// Subtotal / shipping / total rows shared by cart and checkout
export const totalsRows = (t) => `
  <div class="flex justify-between text-sm"><span>Subtotal (${t.count} items)</span><span>${money(t.subtotal)}</span></div>
  <div class="flex justify-between text-sm"><span>Shipping</span><span>${t.shipping ? money(t.shipping) : 'Free'}</span></div>
  <div class="flex justify-between border-t border-slate-200 pt-3 text-lg font-bold dark:border-slate-800"><span>Total</span><span>${money(t.total)}</span></div>`;
