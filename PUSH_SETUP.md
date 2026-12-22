# Streak reminders — setup (about 2 minutes)

Learners who turn on **🎯 Goal & reminder → 🔔 Turn on reminders** now get their reminder even when Leogrow is fully closed.
Leo only reminds them if they haven't reached today's goal yet, once a day, at the time they picked.
If they have done nothing all day and a streak of 2+ days would be lost (no shield), a second message at 21:00 says "Your streak ends tonight!".

## 1. Supabase: make the reminder tables
1. Open supabase.com → your Leogrow project → **SQL Editor** → **New query**.
2. Paste everything from `supabase-push.sql` and click **Run**.

That's all. No new keys are needed: the server makes its own push keys the first time and keeps them safe in Supabase.
(It uses the `SUPABASE_SERVICE_ROLE_KEY` that is already in Netlify for Premium.)

## 2. Try it
- **Android phone or computer (Chrome, Edge, Firefox):** open leogrow.netlify.app → **🎯 Goal & reminder** → **🔔 Turn on reminders** → **Allow**.
  A "🔔 Reminders are on" message pops up within a few seconds. That means it works.
- **iPhone / iPad (iOS 16.4 or newer):** first open the site in Safari, tap **Share ⬆️ → Add to Home Screen**,
  open Leogrow from the Home Screen icon, then turn reminders on as above. (Apple only allows reminders for apps on the Home Screen.)

## Good to know
- Reminders are checked every 15 minutes, so one can arrive up to 15 minutes after the chosen time.
- If the learner is logged in, reaching the goal on one device stops today's reminder on their other devices too.
- Netlify → **Logs → Functions → push-remind** shows how many reminders went out each time.

## Homework messages
`supabase-homework-push.sql` (after `supabase-push.sql` and `supabase-teacher.sql`) adds messages for teacher mode, sent by `homework-remind` every 15 minutes:
- **Student with an account:** the day before homework is due, between 17:00 and 21:00 their time, only if it isn't finished.
- **Teacher:** when a student finishes homework (several students at once make one message; nothing between 22:00 and 8:00).
Each person turns them on per device on the class page or in the Goal & reminder window.
