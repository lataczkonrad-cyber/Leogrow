// Which homework messages go out now, and what they say. No network here, so it can be tested on its own.
//   rows    = homework_push_list() (supabase-homework-push.sql)
//   devices = push_subs of the people in those rows, only with homework = true
import { localNow } from './webpush.mjs';

const EVENING = 17 * 60, EVENING_END = 21 * 60;       // students: the day before, 17:00-21:00 in their own time zone
const MORNING = 8 * 60, NIGHT = 22 * 60;              // teachers: not at night, it waits until 8:00
const JUST_SET = 60 * 60e3;                           // homework set less than an hour ago: they have just heard about it

const isPl = d => /^pl/.test(d.lang || '');
const plForm = (n, one, few, many) => (n === 1 ? one : n % 10 > 1 && n % 10 < 5 && !(n % 100 > 11 && n % 100 < 15) ? few : many);
const tomorrow = day => { const [y, m, d] = day.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d + 1)).toISOString().slice(0, 10); };
const names = (list, and) => (list.length < 2 ? list[0] : list.slice(0, -1).join(', ') + ` ${and} ` + list[list.length - 1]);

export function studentMessage(d, left) {
  return isPl(d)
    ? { t: '📌 Praca domowa na jutro', b: `${plForm(left, 'Została', 'Zostały', 'Zostało')} ${left} ${plForm(left, 'lekcja', 'lekcje', 'lekcji')} do zrobienia. Stuknij, aby zacząć.` }
    : { t: '📌 Homework for tomorrow', b: `${left} ${left === 1 ? 'lesson' : 'lessons'} left to do. Tap to start.` };
}
export function teacherMessage(d, students) {
  const pl = isPl(d), more = students.length - 3, list = students.slice(0, 3);
  if (more > 0) list.push(pl ? `${more} ${plForm(more, 'inna osoba', 'inne osoby', 'innych osób')}` : `${more} more`);
  return { t: pl ? '✅ Praca domowa zrobiona' : '✅ Homework done', b: `${names(list, pl ? 'i' : 'and')}. ${pl ? 'Stuknij, aby zobaczyć wyniki.' : 'Tap to see the results.'}` };
}

// → [{ devices, message(device), marks: [{homework_id, user_id, kind}] }], one per person
export function homeworkMessages(rows, devices, now = new Date()) {
  const of = {}, out = [];
  devices.forEach(d => (of[d.user_id] = of[d.user_id] || []).push(d));
  const group = (kind, key) => { const m = new Map(); rows.filter(r => r.kind === kind).forEach(r => m.set(r[key], [...(m.get(r[key]) || []), r])); return m; };
  const mark = r => ({ homework_id: r.homework_id, user_id: r.user_id, kind: r.kind });

  for (const [user, all] of group('due', 'user_id')) {
    // devices in different time zones: go by the one used last
    const ds = of[user] || [], L = ds.length && localNow(ds[0].tz, now);
    if (!L || L.min < EVENING || L.min >= EVENING_END) continue;
    const rs = all.filter(r => r.due === tomorrow(L.day) && now - new Date(r.created_at) >= JUST_SET);
    if (!rs.length) continue;
    const left = rs.reduce((n, r) => n + r.total - r.done, 0);
    out.push({ devices: ds, message: d => ({ ...studentMessage(d, left), tag: 'leogrow-hw-' + L.day, go: 'class' }), marks: rs.map(mark) });
  }
  for (const [user, rs] of group('done', 'teacher_id')) {
    const ds = of[user] || [], L = ds.length && localNow(ds[0].tz, now);
    if (!L || L.min < MORNING || L.min >= NIGHT) continue;
    const who = [...new Map(rs.map(r => [r.user_id, r.student])).values()], one = new Set(rs.map(r => r.class_id)).size === 1;
    // its own tag each time: the next student must not silently replace an unread message
    out.push({ devices: ds, message: d => ({ ...teacherMessage(d, who), tag: 'leogrow-hwdone-' + now.getTime(), go: one ? 'class/' + rs[0].class_id : 'class' }), marks: rs.map(mark) });
  }
  return out;
}
