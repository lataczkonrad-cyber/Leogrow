// Runs every 15 minutes (Netlify scheduled function). Sends each learner's daily streak reminder
// at their chosen time in their own time zone, only if today's goal isn't reached yet, and at 21:00
// "your streak ends tonight" if they've done nothing all day. The rules are in dueReminder (lib/webpush.mjs).
import { supa, vapidKeys, sendPush, dueReminder } from '../lib/webpush.mjs';

export const config = { schedule: '*/15 * * * *' };

export default async () => {
  const keys = await vapidKeys();
  const now = new Date();
  let sent = 0, gone = 0, failed = 0, after = '';
  for (;;) {
    const rows = await supa('GET', `push_subs?enabled=eq.true&select=endpoint,p256dh,auth,remind_at,tz,lang,goal,streak,active_day,done_day,sent_day&order=endpoint&limit=500${after && '&endpoint=gt.' + encodeURIComponent(after)}`);
    const due = rows.map(r => [r, dueReminder(r, now)]).filter(x => x[1]);
    for (let i = 0; i < due.length; i += 20) {
      await Promise.all(due.slice(i, i + 20).map(async ([r, { t, b, tag, day, mark }]) => {
        try {
          const s = await sendPush(r, { t, b, tag, day }, keys);
          const where = 'push_subs?endpoint=eq.' + encodeURIComponent(r.endpoint);
          if (s === 404 || s === 410) { gone++; await supa('DELETE', where, undefined, 'return=minimal'); }
          else if (s < 300) { sent++; await supa('PATCH', where, { sent_day: mark }, 'return=minimal'); }
          else failed++;
        } catch (e) { failed++; console.error('reminder failed', e.message); }
      }));
    }
    if (rows.length < 500) break;
    after = rows[rows.length - 1].endpoint; // not an offset: old devices are removed as we go
  }
  console.log(`streak reminders: ${sent} sent, ${gone} old devices removed, ${failed} failed`);
  return new Response('ok');
};
