# Offline-First Sync Tester

A dummy project to test all 9 steps of an offline-first sync system.

## Deploy to Railway (3 steps)

1. Push this folder to a GitHub repo
2. Go to [railway.app](https://railway.app) → New Project → Deploy from GitHub repo
3. Select the repo — Railway auto-detects Node.js and deploys

That's it. Your live URL appears in the Railway dashboard.

## What you can test

- **Add records** → saves locally first, syncs to server if online
- **Click "Online" badge** → toggles offline mode
- **Add records while offline** → watch them pile up in the queue
- **Go back online** → queue auto-flushes to server
- **⚡ Conflict button** → simulates same record changed on two devices
- **Sync log** → shows exactly which step (1–9) is happening

## API endpoints

- `GET /api/records` — get all server records + log
- `POST /api/sync` — sync changes `{ changes: [...] }`
- `DELETE /api/records` — clear all server data
