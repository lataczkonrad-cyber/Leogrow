// Runs every 15 minutes (Netlify scheduled function). Tells students about homework due tomorrow that isn't done yet,
// and tells the teacher when a student has finished homework. The rules are in lib/homework.mjs.
import { supa, vapidKeys, sendPush } from '../lib/webpush.mjs';
import { homeworkMessages } from '../lib/homework.mjs';

export const config = { schedule: '*/15 * * * *' };

export default async () => {
  const rows = await supa('POST', 'rpc/homework_push_list', {});
  const people = [...new Set(rows.map(r => (r.kind === 'due' ? r.user_id : r.teacher_id)))];
  const devices = [];
  for (let i = 0; i < people.length; i += 100)
    devices.push(...await supa('GET', `push_subs?homework=eq.true&user_id=in.(${people.slice(i, i + 100).join(',')})&select=endpoint,p256dh,auth,user_id,tz,lang&order=updated_at.desc`));
  const out = homeworkMessages(rows, devices), keys = out.length ? await vapidKeys() : null;
  let sent = 0, gone = 0, failed = 0;
  for (let i = 0; i < out.length; i += 10) {
    await Promise.all(out.slice(i, i + 10).map(async m => {
      let ok = 0;
      await Promise.all(m.devices.map(async d => {
        try {
          const s = await sendPush(d, m.message(d), keys);
          if (s === 404 || s === 410) { gone++; await supa('DELETE', 'push_subs?endpoint=eq.' + encodeURIComponent(d.endpoint), undefined, 'return=minimal'); }
          else if (s < 300) ok++;
          else failed++;
        } catch (e) { failed++; console.error('homework message failed', e.message); }
      }));
      // nothing got through: try again in 15 minutes
      if (ok) { sent++; await supa('POST', 'homework_sent?on_conflict=homework_id,user_id,kind', m.marks, 'resolution=ignore-duplicates,return=minimal').catch(e => console.error('homework mark failed', e.message)); }
    }));
  }
  console.log(`homework messages: ${sent} people told, ${gone} old devices removed, ${failed} failed`);
  return new Response('ok');
};
