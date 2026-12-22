// Streak reminders: the app saves this device's push subscription and its daily state here.
//   GET                              → { key }  the public key the browser needs to subscribe
//   POST {action:'save', sub, state, test}  → keep (or update) this device; test:true also sends a "reminders are on" message
//   POST {action:'off', endpoint}    → forget this device
//   POST {action:'logout', endpoint} → keep the daily reminder, but this device is nobody's account any more (no homework messages)
// Being logged in is optional. If you are, reaching the goal on one device also stops the reminder on your others.
import { json, userFromToken, bearer } from '../lib/leogrow.mjs';
import { supa, vapidKeys, sendPush, localNow } from '../lib/webpush.mjs';

const DAY = /^\d{4}-\d\d-\d\d$/, HM = /^\d\d:\d\d$/;
const clean = (s, re, max = 40) => (typeof s === 'string' && s.length <= max && (!re || re.test(s)) ? s : null);

function goodEndpoint(e) {
  try { const u = new URL(e); return u.protocol === 'https:' && e.length < 1000 && !/^(localhost|127\.|10\.|192\.168\.)/.test(u.hostname); } catch (_) { return false; }
}

export default async req => {
  try {
    if (req.method === 'GET') return json({ key: (await vapidKeys()).publicKey });
    if (req.method !== 'POST') return json({ error: 'GET or POST' }, 405);
    const body = await req.json().catch(() => ({}));
    const enc = encodeURIComponent;

    if (body.action === 'off') {
      if (!goodEndpoint(body.endpoint)) return json({ error: 'bad endpoint' }, 400);
      await supa('DELETE', 'push_subs?endpoint=eq.' + enc(body.endpoint), undefined, 'return=minimal');
      return json({ ok: true });
    }

    if (body.action === 'logout') {
      if (!goodEndpoint(body.endpoint)) return json({ error: 'bad endpoint' }, 400);
      await supa('PATCH', 'push_subs?endpoint=eq.' + enc(body.endpoint), { user_id: null }, 'return=minimal');
      return json({ ok: true });
    }

    if (body.action !== 'save') return json({ error: 'unknown action' }, 400);
    const sub = body.sub || {}, keys = sub.keys || {}, st = body.state || {};
    if (!goodEndpoint(sub.endpoint) || !clean(keys.p256dh, /^[\w-]+=*$/, 120) || !clean(keys.auth, /^[\w-]+=*$/, 60)) return json({ error: 'bad subscription' }, 400);
    const tz = clean(st.tz, /^[\w+\-/]+$/, 60) || 'Europe/Warsaw';
    try { new Intl.DateTimeFormat('en', { timeZone: tz }); } catch (_) { return json({ error: 'bad time zone' }, 400); }
    const user = await userFromToken(bearer(req)).catch(() => null);

    let old = (await supa('GET', `push_subs?endpoint=eq.${enc(sub.endpoint)}&select=user_id,done_day,active_day,streak`))[0] || {};
    // someone else logged in on this device: their days have nothing to do with the last learner's
    if (user && old.user_id && old.user_id !== user.id) old = {};
    const active = clean(st.active_day, DAY);
    const newer = active && (!old.active_day || active >= old.active_day);
    const row = {
      endpoint: sub.endpoint, p256dh: keys.p256dh, auth: keys.auth,
      enabled: st.on !== false,
      remind_at: clean(st.time, HM) || '18:00', tz,
      lang: (st.lang === 'pl' ? 'pl' : 'en') + (st.shield ? '+shield' : ''), // see dueReminder in lib/webpush.mjs
      goal: Math.max(1, Math.min(120, parseInt(st.goal, 10) || 10)),
      // never go backwards: an older report from this device must not undo a newer one
      streak: newer || old.streak == null ? Math.max(0, Math.min(100000, parseInt(st.streak, 10) || 0)) : old.streak,
      active_day: newer ? active : old.active_day || null,
      done_day: [clean(st.done_day, DAY), old.done_day].filter(Boolean).sort().pop() || null,
      updated_at: new Date().toISOString(),
    };
    if (user) row.user_id = user.id;
    else if (body.old && goodEndpoint(body.old)) {
      // the browser renewed this device's address on its own: it still belongs to the same learner
      const was = (await supa('GET', `push_subs?endpoint=eq.${enc(body.old)}&select=user_id,homework`))[0];
      if (was) { row.user_id = was.user_id; row.homework = was.homework; }
    }
    if (typeof st.hw === 'boolean') row.homework = st.hw;
    await supa('POST', 'push_subs?on_conflict=endpoint', row, 'resolution=merge-duplicates,return=minimal');

    // logged in: tell this learner's other devices too, so you aren't reminded about a goal you already reached
    if (user && row.active_day) {
      const others = await supa('GET', `push_subs?user_id=eq.${user.id}&endpoint=neq.${enc(sub.endpoint)}&select=endpoint,lang,active_day,done_day`);
      for (const o of others) {
        const patch = {};
        if (!o.active_day || row.active_day >= o.active_day) Object.assign(patch, { active_day: row.active_day, streak: row.streak, lang: o.lang.split('+')[0] + (st.shield ? '+shield' : '') });
        if (row.done_day && (!o.done_day || row.done_day > o.done_day)) patch.done_day = row.done_day;
        if (Object.keys(patch).length) await supa('PATCH', 'push_subs?endpoint=eq.' + enc(o.endpoint), patch, 'return=minimal');
      }
    }

    let test = null;
    if (body.test) {
      const pl = row.lang.startsWith('pl');
      test = await sendPush(row, body.test === 'hw' ? {
        t: pl ? '🔔 Wiadomości o pracy domowej włączone' : '🔔 Homework messages are on',
        b: pl ? 'Przyjdą na to urządzenie, nawet gdy Leogrow jest zamknięty.' : 'They come to this device, even when Leogrow is closed.',
        tag: 'leogrow-test', go: 'class',
      } : {
        t: pl ? '🔔 Przypomnienia włączone' : '🔔 Reminders are on',
        b: pl ? `Leo przypomni Ci o ${row.remind_at}, jeśli cel nie będzie jeszcze zrobiony.` : `Leo will remind you at ${row.remind_at} if your goal isn't done yet.`,
        tag: 'leogrow-test',
      }, await vapidKeys(), { ttl: 600 });
      // refused for good (not just busy): forget this address, the app then makes a new one
      if (test >= 400 && test < 500 && test !== 429) await supa('DELETE', 'push_subs?endpoint=eq.' + enc(sub.endpoint), undefined, 'return=minimal');
    }
    return json({ ok: true, test, today: localNow(tz).day });
  } catch (e) {
    console.error(e);
    return json({ error: e.message }, 500);
  }
};
