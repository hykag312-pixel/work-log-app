const fs = require('fs');
const path = require('path');

const storagePath = path.join(__dirname, 'storage.json');
let logs = [];

function loadLogs() {
  if (!fs.existsSync(storagePath)) {
    fs.writeFileSync(storagePath, '[]', 'utf8');
  }

  const raw = fs.readFileSync(storagePath, 'utf8');
  logs = JSON.parse(raw || '[]');
}

function saveLogs() {
  fs.writeFileSync(storagePath, JSON.stringify(logs, null, 2), 'utf8');
}

function getLogs() {
  return logs;
}

loadLogs();

module.exports = {
  getLogs,
  getNextId() {
    return logs.length ? Math.max(...logs.map(item => item.id)) + 1 : 1;
  },
  addLog(item) {
    logs.push(item);
    saveLogs();
    return item;
  },
  reloadLogs() {
    loadLogs();
  },
};
