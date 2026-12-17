# Pocket Ledger

A private, offline-first personal finance ledger that runs in your browser and can be installed as a progressive web app.

## Features

- Record income and expenses, with activity search, CSV import, and CSV export.
- Track monthly and category budgets, recurring bills, savings goals, and savings entries.
- View spending summaries and convert currencies using editable built-in estimates.
- Create encrypted backups and restore them with a separate recovery key.
- Use the app offline after it has loaded once; install it from your browser when supported.

## Getting started

Open [Pocket Ledger](https://aakash0070.github.io/pocket-ledger/) and create a password of at least 12 characters. The password encrypts the ledger stored in this browser. The app locks after five minutes of inactivity.

There is no password reset or cloud recovery. If you forget the password, the ledger on that device cannot be unlocked. Keep encrypted backups and their recovery keys somewhere safe and separate.

## Privacy and backups

The ledger is encrypted and stored in your browser; it is not synced to a Pocket Ledger server. The optional personalized AI insight works when the app is opened in Claude. If used, it sends a summary of your finances (such as spending totals, category totals, savings goals, and recurring-bill count) to Claude to generate the insight.

Encrypted backups require their separate recovery key to restore. CSV exports and older plain JSON backups are not encrypted, so store them carefully.

## Run locally

Serve the project over localhost so the service worker and install features can work:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Deployment

GitHub Pages is configured to publish the `main` branch from the repository root. The public site is <https://aakash0070.github.io/pocket-ledger/>.
