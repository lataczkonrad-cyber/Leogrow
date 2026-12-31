/* Leogrow Tracker: every account on the site and how each one is doing. Only for the owner.
   The database decides who may see anything (supabase-owner.sql); this page only draws the answer.
   Names, e-mails and progress come from learners' browsers, so all text goes in through h() as plain text, never as HTML. */
(() => {
'use strict';
const cfg = window.LINGROW_CONFIG;
// its own sign-in, separate from the learners' app on the same address
const db = supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, { auth: { storageKey: 'leogrow-tracker', flowType: 'pkce' } });
const app = document.getElementById('app'), acts = document.getElementById('acts');
const DAY = 864e5;
let user = null, accounts = null, payments = [], loadedAt = 0, lessons = null, drawn = 0;
const list = { q: '', show: 'all', sort: 'seen' };

/* ---------- small helpers ---------- */
function h(tag, props, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v);
  }
  e.append(...kids.flat().filter(k => k != null && k !== false));
  return e;
}
const dayKey = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const keyBack = n => { const d = new Date(); return dayKey(new Date(d.getFullYear(), d.getMonth(), d.getDate() - n)); };
const keyDate = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const fmt = (d, year = true) => new Date(d).toLocaleDateString('en-GB', year ? { day: 'numeric', month: 'short', year: 'numeric' } : { day: 'numeric', month: 'short' });
function ago(ms) {
  if (!ms) return 'never';
  const n = Math.round((keyDate(keyBack(0)) - keyDate(dayKey(new Date(ms)))) / DAY);
  return n <= 0 ? 'today' : n === 1 ? 'yesterday' : n < 30 ? n + ' days ago' : fmt(ms);
}
const zl = gr => (gr / 100).toLocaleString('pl-PL', { minimumFractionDigits: gr % 100 ? 2 : 0, maximumFractionDigits: 2, useGrouping: 'always' }) + ' zł';
const sum = list => list.reduce((s, p) => s + p.amount, 0);
const paidBy = a => payments.filter(p => p.user === a.id);
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const mins = s => Math.round(s / 60);
const time = m => m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}`;
const seen = a => Math.max(a.synced || 0, a.login || 0);
const isPrem = a => (a.premium || 0) > Date.now();
const premText = a => isPrem(a) ? 'until ' + fmt(a.premium) : a.premium ? 'ended ' + fmt(a.premium) : 'no';
const trackName = t => t === 'kids' ? 'Kids' : t === 'adults' ? 'Teens & Adults' : t === 'business' ? 'Business' : t || '';
const nameOf = a => a.name || (a.email || '').split('@')[0] || 'No name';
const levelOf = a => a.level ? `${a.track === 'kids' ? 'Kids ' : ''}${a.level}` : 'not chosen';
const secs = (a, n) => { let s = 0; for (let i = 0; i < n; i++) s += a.secs[keyBack(i)] || 0; return s; };
// the same rule as in the app: a day counts with a finished lesson or a reached goal, and shield days keep the chain
function streak(a) { const set = new Set([...a.days, ...a.frozen]); let i = set.has(keyBack(0)) ? 0 : 1, n = 0; while (set.has(keyBack(i))) { n++; i++; } return n; }
const lastPractice = a => { const k = [a.days[a.days.length - 1], ...Object.keys(a.secs).filter(k => a.secs[k] >= 60)].filter(Boolean).sort().pop(); return k ? keyDate(k).getTime() : 0; };

/* ---------- drawing pieces ---------- */
const num = (v, label, sub) => h('div', { class: 'box num' }, h('b', {}, String(v)), h('span', {}, label), h('small', {}, sub));
function chart(perDay, title) { // perDay: 'YYYY-MM-DD' -> seconds, last 30 days
  const keys = Array.from({ length: 30 }, (_, i) => keyBack(29 - i)), m = keys.map(k => mins(perDay[k] || 0));
  const total = m.reduce((a, b) => a + b, 0), top = Math.max(10, Math.ceil(Math.max(...m) / 10) * 10);
  const tip = h('div', { class: 'tip', hidden: true });
  const show = e => { const b = e.currentTarget, w = b.parentNode.offsetWidth; tip.textContent = b.getAttribute('aria-label'); tip.hidden = false;
    const half = tip.offsetWidth / 2; tip.style.left = Math.min(w - half, Math.max(half, b.offsetLeft + b.offsetWidth / 2)) + 'px'; };
  const hide = () => { tip.hidden = true; };
  const bars = h('div', { class: 'bars' }, keys.map((k, i) => {
    const bar = h('i'); bar.style.height = m[i] ? `max(3px, ${100 * m[i] / top}%)` : '0';
    return h('button', { type: 'button', 'aria-label': `${fmt(keyDate(k), false)}: ${time(m[i])}`, onmouseenter: show, onfocus: show, onclick: show, onmouseleave: hide, onblur: hide }, bar);
  }));
  return h('section', { class: 'box' }, h('div', { class: 'head' }, h('h2', {}, title), h('span', { class: 'soft' }, `${time(total)} in 30 days, busiest day ${time(Math.max(...m))}`)),
    h('div', { class: 'chart' }, bars, tip, h('div', { class: 'scale' }, h('span', {}, fmt(keyDate(keys[0]), false)), h('span', {}, 'today'))));
}
function put(...kids) { app.replaceChildren(...kids.filter(Boolean)); }
function wait(text) { put(h('p', { class: 'empty' }, text)); }
function problem(text, again) { put(h('div', { class: 'box login' }, h('h2', {}, 'That did not work'), h('p', {}, text), again && h('button', { class: 'alt', onclick: again }, 'Try again'))); }
function drawActs() {
  acts.replaceChildren(...(user ? [h('button', { onclick: () => load(true) }, 'Refresh'), h('button', { onclick: signOut }, 'Log out')] : []));
}

/* ---------- sign-in ---------- */
function drawLogin(text) {
  const err = h('p', { class: 'err', role: 'alert' }, text || '');
  const email = h('input', { type: 'email', autocomplete: 'username', required: true }), pass = h('input', { type: 'password', autocomplete: 'current-password', required: true });
  const go = h('button', { class: 'go' }, 'Log in');
  put(h('div', { class: 'box login' }, h('h1', {}, 'Log in'), h('p', { class: 'soft' }, 'Use your own Leogrow owner account.'),
    h('form', { onsubmit: async e => { e.preventDefault(); go.disabled = true; err.textContent = '';
      const { error } = await db.auth.signInWithPassword({ email: email.value.trim(), password: pass.value });
      go.disabled = false; if (error) err.textContent = /invalid/i.test(error.message) ? 'Wrong e-mail or password.' : error.message; } },
      h('label', {}, 'E-mail', email), h('label', {}, 'Password', pass), err, go),
    h('button', { class: 'alt', onclick: async () => {
      const { error } = await db.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + '/tracker/', queryParams: { prompt: 'select_account' } } });
      if (error) err.textContent = error.message; } }, 'Log in with Google')));
}
async function signOut() { await db.auth.signOut({ scope: 'local' }); } // only here; the app stays logged in

/* ---------- data ---------- */
async function ask(fn, args) {
  const { data, error } = await db.rpc(fn, args);
  if (error) throw new Error(/fetch|network/i.test(error.message) ? 'No connection to the server. Check your internet and try again.' : error.message);
  if (!data || !data.ok) {
    if (data && data.why === 'gone') throw new Error('This account no longer exists.');
    const mail = user && user.email; await signOut(); drawLogin(`${mail || 'This account'} is not the owner account, so there is nothing to show.`); return null;
  }
  return data;
}
async function load(force) {
  if (!user) return;
  const me = ++drawn;
  try {
    if (!lessons) lessons = await fetch('/tracker/lessons.json').then(r => r.ok ? r.json() : {}).catch(() => ({}));
    if (force || !accounts) { if (!accounts) wait('Loading accounts…'); const d = await ask('owner_accounts'); if (!d) return; accounts = d.accounts; payments = d.payments; loadedAt = Date.now(); }
    if (me !== drawn) return;
    const m = location.hash.match(/^#\/a\/([0-9a-f-]{36})$/);
    if (!m) return drawList();
    if (!force) wait('Loading account…');
    const d = await ask('owner_account', { p_user: m[1] });
    if (d && me === drawn) drawAccount(d.account);
  } catch (e) { if (me === drawn) problem(e.message, () => load(true)); }
}

/* ---------- money: typed in by the owner, because payments are taken outside the app ---------- */
const payRow = (p, title, extra) => h('tr', {}, h('td', { class: 'who' }, title, h('small', {}, [fmt(keyDate(p.day)), p.note].filter(Boolean).join(', '))), h('td', { class: 'r nowrap' }, h('b', {}, zl(p.amount))), extra && h('td', { class: 'r' }, extra));
function moneyBox() {
  const now = keyBack(0), month = payments.filter(p => p.day.slice(0, 7) === now.slice(0, 7)), year = payments.filter(p => p.day.slice(0, 4) === now.slice(0, 4));
  return h('section', { class: 'box money' }, h('h2', {}, 'Money collected'),
    h('div', { class: 'sums' }, [[sum(payments), 'in total'], [sum(year), 'this year'], [sum(month), 'this month']].map(([v, t]) => h('div', {}, h('b', {}, zl(v)), h('span', {}, t)))),
    payments.length ? h('details', {}, h('summary', {}, 'All payments', h('span', { class: 'soft' }, `: ${payments.length}`)), h('table', {}, h('tbody', {}, payments.map(p => payRow(p, p.user ? h('a', { href: '#/a/' + p.user }, nameOf(accounts.find(a => a.id === p.user) || { email: p.who })) : h('b', {}, p.who + ' (account deleted)'))))))
      : h('p', { class: 'soft small' }, 'Nothing written down yet. Open a person and add what they paid.'));
}
function payBox(a) {
  const mine = paidBy(a), err = h('p', { class: 'err', role: 'alert' });
  const amount = h('input', { inputmode: 'decimal', placeholder: '24,99', required: true, autocomplete: 'off' }), day = h('input', { type: 'date', value: keyBack(0), max: keyBack(0), required: true });
  const note = h('input', { maxlength: 200, placeholder: '1 month, BLIK', autocomplete: 'off' }), go = h('button', { class: 'go' }, 'Add payment'), id = crypto.randomUUID();
  const save = async (btn, fn, args) => { btn.disabled = true; err.textContent = ''; try { if (await ask(fn, args)) await load(true); } catch (e) { err.textContent = 'Not saved. ' + e.message; btn.disabled = false; } };
  return h('section', { class: 'box money' }, h('div', { class: 'head' }, h('h2', {}, 'Paid for Premium'), h('b', { class: 'big' }, zl(sum(mine)))),
    mine.length ? h('table', {}, h('tbody', {}, mine.map(p => { let sure = false; return payRow(p, h('b', {}, 'Payment'), h('button', { class: 'alt', onclick: e => {
      if (!sure) { sure = true; e.target.textContent = 'Really delete?'; return; } save(e.target, 'owner_payment_delete', { p_id: p.id }); } }, 'Delete')); }))) : '',
    h('form', { class: 'pay', onsubmit: e => { e.preventDefault();
      const v = amount.value.replace(/\s|zł/g, '').replace(',', '.'), gr = Math.round(Number(v) * 100);
      if (!/^\d+(\.\d{1,2})?$/.test(v) || gr < 1 || gr > 1e7) { err.textContent = 'Write the amount like 24,99.'; amount.focus(); return; }
      save(go, 'owner_payment_add', { p_id: id, p_user: a.id, p_amount: gr, p_day: day.value, p_note: note.value }); } },
      h('label', {}, 'Amount in zł', amount), h('label', {}, 'Date', day), h('label', {}, 'Note (optional)', note), go), err,
    h('p', { class: 'soft small' }, 'This only writes the money down. It does not turn Premium on.'));
}

/* ---------- all accounts ---------- */
const SHOW = { all: ['All accounts', () => true], prem: ['Premium', isPrem], free: ['Without Premium', a => !isPrem(a)],
  week: ['Opened in the last 7 days', a => seen(a) > Date.now() - 7 * DAY], quiet: ['Not opened for 14 days', a => seen(a) < Date.now() - 14 * DAY], none: ['No lesson finished yet', a => !a.done] };
const SORT = { seen: ['Last opened', a => -seen(a)], joined: ['Newest accounts', a => -a.joined], done: ['Most lessons', a => -a.done], secs: ['Most time this week', a => -secs(a, 7)],
  streak: ['Longest streak', a => -streak(a)], paid: ['Paid the most', a => -sum(paidBy(a))], prem: ['Premium ends soonest', a => isPrem(a) ? a.premium : Infinity], name: ['Name', a => nameOf(a).toLowerCase()] };
function drawList() {
  document.title = 'Leogrow Tracker';
  const n = accounts.length, week = accounts.filter(SHOW.week[1]).length, fresh = accounts.filter(a => a.joined > Date.now() - 7 * DAY).length, prem = accounts.filter(isPrem);
  const soon = prem.filter(a => a.premium < Date.now() + 14 * DAY).length, all = {};
  accounts.forEach(a => Object.entries(a.secs).forEach(([k, s]) => { all[k] = (all[k] || 0) + s; }));
  const box = h('div', { class: 'box list' });
  const rows = () => {
    const q = list.q.trim().toLowerCase(), key = SORT[list.sort][1];
    const out = accounts.filter(a => SHOW[list.show][1](a) && (!q || (nameOf(a) + ' ' + a.email + ' ' + a.classes.join(' ')).toLowerCase().includes(q)))
      .map(a => [key(a), a]).sort((x, y) => x[0] < y[0] ? -1 : x[0] > y[0] ? 1 : 0).map(x => x[1]);
    box.replaceChildren(out.length ? h('table', { class: 'accs' }, h('thead', {}, h('tr', {}, ['Account', 'Level', 'Last opened'].map(t => h('th', {}, t)), ['Streak', 'Lessons', 'Last 7 days'].map(t => h('th', { class: 'r' }, t)), h('th', {}, 'Premium'), h('th', {}, 'Joined'))),
      h('tbody', {}, out.map(a => h('tr', { onclick: e => { if (!e.target.closest('a')) location.hash = '#/a/' + a.id; } },
        h('td', { class: 'who' }, h('a', { href: '#/a/' + a.id }, nameOf(a)), h('small', {}, a.email || '')),
        h('td', { 'data-l': 'Level' }, levelOf(a)), h('td', { 'data-l': 'Opened' }, ago(seen(a))),
        h('td', { class: 'r', 'data-l': 'Streak' }, plural(streak(a), 'day')), h('td', { class: 'r', 'data-l': 'Lessons' }, String(a.done)), h('td', { class: 'r', 'data-l': '7 days' }, time(mins(secs(a, 7)))),
        h('td', { 'data-l': 'Premium' }, h('span', { class: isPrem(a) ? 'prem' : 'soft' }, premText(a)), paidBy(a).length ? h('small', { class: 'soft paid' }, 'paid ' + zl(sum(paidBy(a)))) : ''), h('td', { 'data-l': 'Joined' }, fmt(a.joined)))))) :
      h('p', { class: 'empty' }, n ? 'No account matches. Change the search or the filter.' : 'Nobody has signed up yet.'));
  };
  const pick = (k, opts, label) => h('select', { 'aria-label': label, onchange: e => { list[k] = e.target.value; rows(); } }, Object.entries(opts).map(([v, o]) => h('option', { value: v, selected: list[k] === v }, (k === 'sort' ? 'Sort: ' : '') + o[0])));
  put(h('div', { class: 'head' }, h('h1', {}, 'Accounts'), h('span', { class: 'soft small' }, 'Updated ' + new Date(loadedAt).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }))),
    h('div', { class: 'nums' }, num(n, n === 1 ? 'account' : 'accounts', fresh ? `${fresh} new this week` : 'none new this week'), num(week, 'opened the app', 'in the last 7 days'),
      num(prem.length, 'with Premium', soon ? `${soon} ending within 14 days` : 'none ending within 14 days'), num(time(mins(accounts.reduce((s, a) => s + secs(a, 7), 0))), 'of learning', 'in the last 7 days')),
    moneyBox(), chart(all, 'Learning time, everyone'),
    h('div', { class: 'tools' }, h('input', { type: 'search', placeholder: 'Search a name or e-mail', 'aria-label': 'Search a name or e-mail', value: list.q, oninput: e => { list.q = e.target.value; rows(); } }), pick('show', SHOW, 'Which accounts'), pick('sort', SORT, 'Sort by')), box);
  rows();
}

/* ---------- one account ---------- */
function drawAccount(a) {
  document.title = nameOf(a) + ' · Leogrow Tracker';
  const name = id => (lessons[id] || [/^wl-/.test(id) ? 'Word list' : id])[0], group = id => (lessons[id] || [0, 'Other'])[1];
  const totals = {}, got = {};
  Object.values(lessons).forEach(([, g]) => { totals[g] = (totals[g] || 0) + 1; });
  Object.keys(a.lessons).forEach(id => { (got[group(id)] = got[group(id)] || []).push(id); });
  const order = Object.keys(totals).concat('Other').filter(g => got[g]), last = lastPractice(a);
  const placed = Object.entries(a.placed).map(([t, l]) => `${trackName(t)} ${l}`).join(', ');
  const fact = (t, d) => d && h('div', {}, h('dt', {}, t), h('dd', {}, d));
  const stars = n => n ? `${n} of 3 stars` : '';
  put(h('a', { class: 'back', href: '#/' }, '← All accounts'), h('h1', {}, nameOf(a)),
    h('dl', { class: 'facts' }, fact('E-mail', a.email), fact('Joined', fmt(a.joined) + (a.google ? ', with Google' : '')), fact('Last opened', ago(seen(a))), fact('Last practised', ago(last)),
      fact('Level', a.level ? `${trackName(a.track)} ${a.level}` : 'not chosen'), fact('Placement test', placed), fact('Premium', premText(a)), fact('Class', a.classes.join(', ')), a.tester && fact('Tester account', 'yes')),
    h('div', { class: 'nums' }, num(streak(a), 'day streak', plural(a.days.length, 'day') + ' practised in total'), num(a.done, a.done === 1 ? 'lesson finished' : 'lessons finished', 'since joining'),
      num(time(mins(secs(a, 7))), 'of learning', 'in the last 7 days'), num(a.points, 'points', 'since joining')),
    payBox(a), chart(a.secs, 'Learning time'),
    h('div', { class: 'two' },
      h('section', { class: 'box' }, h('h2', {}, 'Latest lessons'), a.log.length ? h('div', { class: 'scroll', tabindex: 0, role: 'region', 'aria-label': 'Latest lessons' }, h('table', {}, h('tbody', {}, a.log.map(e =>
        h('tr', {}, h('td', { class: 'who' }, h('b', {}, e.k === 'R' && !lessons[e.l] ? 'Review' : name(e.l)), h('small', {}, [lessons[e.l] && group(e.l), fmt(e.t), e.m >= 60 && time(mins(e.m))].filter(Boolean).join(', '))),
          h('td', { class: 'r' }, e.p == null ? stars(e.s) : `${e.p}% right`)))))) : h('p', { class: 'soft' }, 'No dated lessons yet. The app has kept dates and scores since 22 December 2026, so older lessons only show under Finished lessons.')),
      h('div', { class: 'stack' },
        h('section', { class: 'box' }, h('h2', {}, 'Finished lessons'), order.length ? order.map(g => { const bar = h('i'), t = Math.max(totals[g] || 0, got[g].length); bar.style.width = 100 * got[g].length / t + '%';
          return h('details', {}, h('summary', {}, g, h('span', { class: 'soft' }, `: ${got[g].length}${totals[g] ? ' of ' + t : ''}`), h('div', { class: 'track' }, bar)), h('ul', {}, got[g].map(id => h('li', {}, name(id), a.lessons[id] ? h('span', { class: 'soft' }, ', ' + stars(a.lessons[id])) : ''))));
        }) : h('p', { class: 'soft' }, 'None yet.')),
        h('section', { class: 'box' }, h('h2', {}, 'Words to practise'), a.words.length ? [h('p', { class: 'soft small' }, 'Words they got wrong, with how many times.'), h('ul', { class: 'words' }, a.words.map(([w, n]) => h('li', {}, h('span', {}, w), h('span', { class: 'soft' }, n + '×'))))] : h('p', { class: 'soft' }, 'No missed words saved.')))));
  window.scrollTo(0, 0);
}

/* ---------- start ---------- */
window.addEventListener('hashchange', () => load());
document.addEventListener('visibilitychange', () => { if (!document.hidden && user && accounts && Date.now() - loadedAt > 5 * 60e3 && !app.contains(document.activeElement)) load(true); });
db.auth.onAuthStateChange((ev, session) => {
  const id = user && user.id, now = session && session.user; user = now || null; drawActs();
  if (!user) { accounts = null; drawn++; if (ev !== 'TOKEN_REFRESHED') drawLogin(); }
  else if (user.id !== id) { accounts = null; setTimeout(() => load(), 0); } // not inside the callback: the client is still locked there
});
})();
