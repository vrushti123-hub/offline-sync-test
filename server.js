const express = require('express');
const app = express();
app.use(express.json());
app.use(express.static('public'));

const db = [];
const syncLog = [];

app.get('/api/records', (req, res) => {
  res.json({ records: db, log: syncLog.slice(-20) });
});

app.post('/api/sync', (req, res) => {
  const { changes } = req.body;
  if (!changes || !Array.isArray(changes)) {
    return res.status(400).json({ error: 'changes array required' });
  }

  const results = [];
  for (const change of changes) {
    const { id, action, label, timestamp } = change;
    const existing = db.find(r => r.id === id);

    if (action === 'delete') {
      const idx = db.findIndex(r => r.id === id);
      if (idx !== -1) db.splice(idx, 1);
      results.push({ id, status: 'deleted' });
    } else if (existing) {
      if (timestamp > existing.timestamp) {
        existing.label = label;
        existing.timestamp = timestamp;
        existing.synced = true;
        results.push({ id, status: 'updated', record: existing });
      } else {
        results.push({ id, status: 'conflict', serverRecord: existing });
      }
    } else {
      const record = { id, label, timestamp, synced: true };
      db.push(record);
      results.push({ id, status: 'created', record });
    }

    syncLog.push({
      time: new Date().toISOString(),
      action: action || 'upsert',
      id,
      label,
      status: results[results.length - 1].status
    });
  }

  res.json({ results, totalRecords: db.length });
});

app.delete('/api/records', (req, res) => {
  db.length = 0;
  syncLog.length = 0;
  res.json({ message: 'cleared' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Sync server running on port ${PORT}`));
