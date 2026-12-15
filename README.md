# My Money

![My Money: your monthly budget on a card](docs/screenshot.png)

**Live app:** https://deft-kheer-b048e0.netlify.app

A private, offline expense tracker for your phone. It has no accounts, no server, no tracking and no ongoing costs. All your data stays on your device.

## What's in this folder

| File | What it does |
|---|---|
| `index.html` | The whole app: layout, styles and code |
| `manifest.json` | Lets phones install it as an app (name, icon, colours) |
| `service-worker.js` | Saves the app files so it works offline |
| `icons/` | App icons for Android, iPhone and browsers |
| `fonts/` | Schibsted Grotesk and IBM Plex Mono, bundled so the app works offline (SIL Open Font License) |
| `docs/` | `screenshot.png`, the picture shown at the top of this README (not used by the app) |

## 1. Try it on your computer

A service worker only runs from a web server, not from a file opened by double-clicking. From inside this folder, run:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. If you open `index.html` directly the app still works, but it won't be installable or available offline.

## 2. Put it online for free

### Option A: GitHub Pages
1. Create a free account at github.com, then make a **new public repository** (for example `my-money`).
2. Click **Add file → Upload files** and drag in everything from this folder, including the `icons` folder. Click **Commit changes**.
3. Go to **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, pick `main` and `/ (root)`, then click **Save**.
4. After a minute or two the app is live at `https://YOUR-USERNAME.github.io/my-money/`.

### Option B: Netlify
1. Create a free account at netlify.com.
2. Go to **Add new site → Deploy manually** and drag this whole folder onto the page.
3. You get a link like `https://something.netlify.app`, which you can rename in *Site settings*.

Both options give you HTTPS, which installing and offline use require.

> **Privacy:** the page itself is public, but your expenses are not. Each person who opens the link gets their own empty app, and their data stays in their own browser. Nothing is ever uploaded.

## 3. Install it on your phone

**iPhone / iPad**: open your link in **Safari**, tap **Share** (the square with an arrow), then **Add to Home Screen → Add**.

**Android**: open your link in **Chrome**, tap the **⋮** menu, then **Install app** (or **Add to Home screen**). An **Install** button may also appear on the app's Backup tab.

Always open the app from the home screen icon. On iPhone, the home screen app and Safari keep **separate** data, so stick to one of them.

## 4. Offline use

After the first visit, the app works without internet: on a plane, in a tunnel or with mobile data off. An "Offline – still works" label appears when you're offline. Nothing in the app ever needs a connection.

## 5. Google Drive backup (automatic)

Once set up, every change is copied to a hidden **My Money** folder in your own Google Drive, plus one copy a day for the last 7 days. If your phone is wiped or you get a new phone, sign in and everything comes back. Only the person who signs in can see their data; nobody else (not even the app's owner) can.

### One-time setup: get a Google client ID (free, about 10 minutes)
1. Go to **console.cloud.google.com** and sign in with your Google account. Create a project called `My Money`.
2. Open **APIs & Services → Library**, search for **Google Drive API** and click **Enable**.
3. Open **Google Auth Platform** (or **APIs & Services → OAuth consent screen**) and click **Get started**. App name: `My Money`, your email as support email, Audience: **External**, your email as contact. Finish.
4. Under **Audience → Test users**, add your Gmail address (and anyone else who will use the app). Or click **Publish app** so anyone can sign in. The app only asks for its own hidden folder, which Google classes as non-sensitive, so no review is needed.
5. Under **Data access → Add or remove scopes**, tick `.../auth/drive.appdata` and save.
6. Under **Clients → Create client**, choose **Web application**. Under **Authorized JavaScript origins** add `https://deft-kheer-b048e0.netlify.app` (your app's exact address, no slash at the end). Click **Create**.
7. Copy the **Client ID** (it ends in `.apps.googleusercontent.com`). You don't need the client secret; never put it in the app.
8. Either paste it in the app (**Menu → Backup → Set up Google sign-in → Save client ID**), or put it between the quotes in `const GOOGLE_CLIENT_ID = "";` near the top of the script in `index.html` and re-upload, so everyone who uses your link gets it.

Then tap **Sign in with Google** on the Backup screen. While the project is in testing mode Google shows "Google hasn't verified this app": tap **Continue**.

How it behaves:
- Changes are saved to Drive a couple of seconds after you make them, while you're online.
- Google's sign-in lasts about an hour. After that, a **Sync now** button appears on the card when there are unsaved changes; one tap signs you in again.
- If the phone suddenly has far less data than the Drive copy (for example after it was wiped), the app won't upload over Drive. It offers to bring the Drive copy back instead.
- **Stop syncing on this phone** disconnects without deleting anything from Drive.

## 6. Backup files



Your data lives only in your browser's storage on that device. You lose it if you:
- clear your browser data or website data,
- delete the app (on iPhone, removing the home screen app deletes its data),
- lose or reset your phone.

**Back up every week or two.** The app reminds you if it's been more than 14 days.

- **Make a backup:** go to the **Backup** tab and tap **Download backup**, or **Share backup** to send it straight to Google Drive, iCloud Drive or your email. The file is named like `mymoney-backup-2026-11-20.json`.
- **Store it somewhere other than your phone**, such as cloud storage or an email to yourself. Keep a few older copies too.
- **Restore:** on the **Backup** tab, tap **Restore from a backup file…** and pick a backup. Before anything changes, you'll see what's in the file, and then you choose:
  - **Add new items**: adds only what you don't already have. Expenses already in the app are skipped, so nothing gets doubled. Months you already have keep their current budget.
  - **Replace all my data**: swaps everything for the backup. A safety copy of your current data downloads automatically first.
- A broken or wrong file is rejected, and your data is left untouched.

**Moving to a new phone:** download a backup on the old phone, install the app on the new phone, then restore the backup there.

Backups from the very first single-page version of My Money can also be restored. If you used that version in the same browser, the app also moves its data across automatically the first time it opens (the old copy is left in place).

## How the app works

- **Card** (home) opens on the current month. Your budget is shown as a black debit card: what's available, what's loaded, what's spent and when it's "valid till". Below it, Needs and Wants show what's left in each category; a category that's over budget turns into a solid black row. Use ‹ › to see other months.
- **Add expense**: type an amount, tap a category, save. The date defaults to today and the app remembers your last category. If it will push a category over its limit, it warns you before you save.
- **Edit budget / Load card**: set the money for the month and a limit per category. At the start of a new month the card shows "Not loaded yet"; loading it copies last month's limits and lets you tick **Carry forward** for last month's leftover. Past months are never changed.
- **Subscriptions** (link on the card): set up things you pay for regularly, like Claude, Spotify or the gym, with the amount, how often (monthly, yearly, weekly) and the next charge date. On each charge date the card asks **Add** or **Skip** before it goes on your bill as a **Subscriptions** expense, marked ↻ (missed ones wait until you open the app). Charges still due later in the month are set aside, so the card's "Available" is what you can really spend, and a reminder appears when one is due within 3 days. Deleting a subscription stops future charges but keeps past ones.
- **Bills** (electricity, phone bill, rent) are a separate category and are never added automatically: add them with **Add expense** when they arrive.
- **Your own categories**: in **Add expense**, tap **+ New category** under Needs or Wants (for example Rent, Money sent home, Gifts). It's created and selected in one go, and you can give it a monthly limit in **Edit budget**. The **Categories** link on the card lets you rename or archive them. Archived categories disappear from Add expense but past expenses keep them, and a category can only be deleted if no expense uses it. Up to 8 active custom categories.
- **Money received** records extra money (a gift, a refund) for that month only.
- **Can I afford it?** (button on the card): enter a price and category and get **Approved** or **Declined** with the numbers. Nothing is saved unless you tap **I bought it – add as expense**.
- **Bill**: every expense printed as a receipt, grouped by day, with Needs/Wants subtotals and "Change left". Filter by month and category, sort, tap a line to edit or delete (deleting asks first and offers **Undo**). The share button sends the bill as text.
- **History**: each month's loaded, spent and left, the change from the month before, and a side-by-side comparison of any two months.
- **Menu** (round button, bottom left): tap it and Card, Bill, History and Backup appear around it like Saturn's rings. The tag next to it shows which page you're on. New users get a one-time "Tap here to switch pages" hint.
- **Backup**: backup status, share/download/restore, theme (Light, Dark, Auto) and install help.
- Amounts are stored as whole cents, currency is AUD and dates are Australian format.

## Updating the app later

If you change any file, open `service-worker.js` and increase the version, for example `mymoney-v2.4.0` → `mymoney-v2.4.1`, then upload again. Phones pick up the new version the next time the app opens online, sometimes after one more reopen. Updating the app never touches your saved data.

If you add a new file, add it to the `APP_FILES` list in `service-worker.js` too.

## Data format (for the curious)

Backups are plain JSON:

```json
{
  "format": "mymoney-backup", "version": 1, "currency": "AUD",
  "months":   [{ "month": "2026-11", "base": 80000, "carryIn": 0, "extras": [], "limits": { "food": 30000, "fun": 6000 } }],
  "expenses": [{ "id": "…", "amount": 1250, "category": "eatout", "note": "pho", "date": "2026-11-03" }]
}
```

Amounts are in cents (`1250` = $12.50). Category keys are `food`, `transport`, `care`, `bills`, `subs` (Needs) and `eatout`, `fun`, `misc` (Wants).
