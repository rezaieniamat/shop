// DEMO account area: login, register, forgot password, profile and order history.
// There is no server on GitHub Pages, so the "session" is just localStorage.
// Look for the "BACKEND:" comments to see where real authentication would connect.
import { mountLayout } from '../components/layout.js';
import { field, toast } from '../components/ui.js';
import { user, orders } from '../utils/storage.js';
import { validateForm, rules as r } from '../utils/validate.js';
import { money, esc } from '../utils/format.js';

const main = mountLayout();
const go = (hash) => { location.hash = hash; render(); };

const notice = (html) => `<p class="mt-5 rounded-xl bg-amber-50 p-3 text-xs text-amber-800 dark:bg-amber-500/10 dark:text-amber-300"><strong>Demo only.</strong> ${html}</p>`;
const link = (hash, text) => `<a href="#${hash}" class="font-medium text-brand dark:text-indigo-400">${text}</a>`;
const authCard = (title, body) => `<div class="container-x"><div class="card mx-auto my-12 max-w-md p-8"><h1 class="mb-6 text-2xl font-bold">${title}</h1>${body}</div></div>`;

const dash = (active, body) => `
  <div class="container-x grid gap-8 py-10 md:grid-cols-[14rem_1fr]">
    <nav aria-label="Account" class="card h-fit p-2 text-sm font-medium">
      ${[['profile', 'Profile'], ['orders', 'Order history']].map(([k, l]) => `<a href="#${k}" class="block rounded-xl px-4 py-2 ${k === active ? 'bg-brand text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800'}">${l}</a>`).join('')}
      <button data-logout class="block w-full rounded-xl px-4 py-2 text-left text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10">Log out</button>
    </nav>
    <section>${body}</section>
  </div>`;

const views = {
  login: () => authCard('Log in', `
    <form data-form="login" novalidate>
      ${field({ name: 'email', label: 'Email', type: 'email', autocomplete: 'email' })}
      ${field({ name: 'password', label: 'Password', type: 'password', autocomplete: 'current-password' })}
      <button class="btn btn-primary w-full">Log in</button>
    </form>
    <p class="mt-4 text-sm">${link('forgot', 'Forgot password?')} · ${link('register', 'Create an account')}</p>
    ${notice('Any valid email and a password of 6+ characters will log you in. A real site would call an auth service (Firebase Auth, Supabase, Auth0 or your own API) inside <code>handlers.login</code> in <code>src/pages/account.js</code>.')}`),

  register: () => authCard('Create account', `
    <form data-form="register" novalidate>
      ${field({ name: 'name', label: 'Full name', autocomplete: 'name' })}
      ${field({ name: 'email', label: 'Email', type: 'email', autocomplete: 'email' })}
      ${field({ name: 'password', label: 'Password', type: 'password', autocomplete: 'new-password' })}
      <button class="btn btn-primary w-full">Register</button>
    </form>
    <p class="mt-4 text-sm">Already registered? ${link('login', 'Log in')}</p>
    ${notice('No account is created on a server. In a real site, <code>handlers.register</code> would call your backend’s sign-up endpoint.')}`),

  forgot: () => authCard('Reset password', `
    <form data-form="forgot" novalidate>
      ${field({ name: 'email', label: 'Email', type: 'email', autocomplete: 'email' })}
      <button class="btn btn-primary w-full">Send reset link</button>
    </form>
    <p class="mt-4 text-sm">${link('login', '← Back to log in')}</p>
    ${notice('No email is sent. A real backend would email a secure reset link.')}`),

  profile: (u) => dash('profile', `
    <h1 class="text-2xl font-bold">My profile</h1>
    <form data-form="profile" novalidate class="card mt-6 grid gap-x-4 p-6 sm:grid-cols-2">
      ${field({ name: 'name', label: 'Full name', value: u.name })}
      ${field({ name: 'email', label: 'Email', type: 'email', value: u.email })}
      ${field({ name: 'phone', label: 'Phone (optional)', type: 'tel', value: u.phone, span: true })}
      <button class="btn btn-primary sm:col-span-2">Save changes</button>
    </form>
    ${notice('Profile data is stored only in this browser (localStorage). A real app would save it in your database.')}`),

  orders: () => {
    const list = orders.get();
    return dash('orders', `<h1 class="text-2xl font-bold">Order history</h1>
      <div class="mt-6 space-y-4">${list.length ? list.map((o) => `
        <article class="card p-5">
          <div class="flex flex-wrap items-start justify-between gap-2">
            <div><h2 class="font-semibold">Order ${o.id}</h2><p class="text-sm text-slate-500 dark:text-slate-400">${new Date(o.date).toLocaleDateString()}</p></div>
            <span class="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">Processing (demo)</span>
          </div>
          <ul class="mt-3 space-y-1 text-sm">${o.items.map((i) => `<li>${i.qty} × ${esc(i.name)} · ${money(i.total)}</li>`).join('')}</ul>
          <p class="mt-3 font-bold">Total: ${money(o.total)}</p>
        </article>`).join('') : '<p class="card p-8 text-center text-slate-500">No orders yet. Place a demo order at checkout to see it here.</p>'}</div>`);
  },
};

const handlers = {
  login(f) {
    if (!validateForm(f, { email: [r.email], password: [r.min(6)] })) return;
    // BACKEND: e.g. await supabase.auth.signInWithPassword({ email, password })
    const email = f.elements.email.value.trim();
    user.set({ name: email.split('@')[0], email, phone: '' });
    toast('Logged in (demo)'); go('profile');
  },
  register(f) {
    if (!validateForm(f, { name: [r.required('Name')], email: [r.email], password: [r.min(6)] })) return;
    // BACKEND: e.g. await supabase.auth.signUp({ email, password })
    user.set({ name: f.elements.name.value.trim(), email: f.elements.email.value.trim(), phone: '' });
    toast('Account created (demo)'); go('profile');
  },
  forgot(f) {
    if (!validateForm(f, { email: [r.email] })) return;
    // BACKEND: ask your auth service to email a password-reset link
    f.outerHTML = `<p class="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-300">If this were a real store, a reset link would now be on its way to <strong>${esc(f.elements.email.value)}</strong>.</p>`;
  },
  profile(f) {
    if (!validateForm(f, { name: [r.required('Name')], email: [r.email] })) return;
    // BACKEND: PATCH /api/me
    user.set({ name: f.elements.name.value.trim(), email: f.elements.email.value.trim(), phone: f.elements.phone.value.trim() });
    toast('Profile saved');
  },
};

function render() {
  const u = user.get();
  let view = location.hash.slice(1) || (u ? 'profile' : 'login');
  if (!u && ['profile', 'orders'].includes(view)) view = 'login';
  if (u && ['login', 'register', 'forgot'].includes(view)) view = 'profile';
  main.innerHTML = (views[view] || views.login)(u);
}

main.addEventListener('submit', (e) => { e.preventDefault(); handlers[e.target.dataset.form]?.(e.target); });
main.addEventListener('click', (e) => {
  if (e.target.closest('[data-logout]')) { user.clear(); toast('Logged out'); go('login'); }
});
window.addEventListener('hashchange', render);
render();
