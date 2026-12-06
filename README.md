# Isla's 4th Birthday Party — RSVP Website

A whimsical, mobile-friendly RSVP website for **Isla's 4th Birthday** on **Saturday, January 9, 2027** at **Village Theatre (233 Front St, Danville, CA)**.

- **Live Firebase Hosting URL**: `https://isla-4-birthday.web.app`
- **Google Sheet (RSVPs + Summary)**: [Isla's 4th Birthday - Party RSVPs](https://docs.google.com/spreadsheets/d/1KEFmfLQERXWB4MBvNQb1PnkfTQUZHlA4uNlqf8metNc/edit)

## 1. Connect Live RSVPs to Your Google Sheet (60 Seconds)

1. Open your Google Sheet above and click **Extensions → Apps Script**.
2. Delete any placeholder code in `Code.gs`, copy & paste [`google-apps-script.js`](./google-apps-script.js), and click **Save**.
3. Click **Deploy → New deployment** → gear icon → **Web app**:
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
   - Click **Deploy**, authorize permissions, and copy the **Web app URL** (ends in `/exec`).
4. Paste that URL into [`config.js`](./config.js) as `googleAppsScriptUrl`.

## 2. Deploy to Firebase Hosting (`isla-4-birthday`)

This project is preconfigured with [`firebase.json`](./firebase.json) and [`.firebaserc`](./.firebaserc) for project **`isla-4-birthday`**.

```bash
npx firebase-tools login
npx firebase-tools deploy --only hosting
```

Your site will be live at **`https://isla-4-birthday.web.app`**!
