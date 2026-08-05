const http = require('http');
const { URL } = require('url');
const { getLogs, getNextId, addLog, reloadLogs } = require('./dataStore');
const { getUsers, getUserSummary } = require('./adminRoutes');
const { getAttachments, addAttachment, reloadAttachments } = require('./attachmentStore');

const users = [
  { id: 1, name: '홍길동', role: 'admin' },
  { id: 2, name: '김철수', role: 'member' },
  { id: 3, name: '박영희', role: 'member' },
];

function sendJson(res, status, payload) {
  const body = Buffer.from(JSON.stringify(payload), 'utf8');
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': body.length,
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(body);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === 'OPTIONS') {
    sendJson(res, 200, { ok: true });
    return;
  }

  if (req.method === 'GET' && url.pathname === '/health') {
    sendJson(res, 200, { status: 'ok' });
    return;
  }

  if (req.method === 'GET' && url.pathname === '/users') {
    sendJson(res, 200, getUsers());
    return;
  }

  if (req.method === 'GET' && url.pathname === '/admin/summary') {
    sendJson(res, 200, getUserSummary());
    return;
  }

  if (req.method === 'GET' && url.pathname === '/logs') {
    reloadLogs();
    reloadAttachments();
    const logs = getLogs();
    const attachments = getAttachments();
    const items = logs.map(log => ({
      ...log,
      attachments: attachments.filter(item => item.logId === log.id),
    }));
    sendJson(res, 200, { items });
    return;
  }

  if (req.method === 'POST' && url.pathname === '/login') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const found = users.find(user => user.name === payload.name);
        if (!found) {
          sendJson(res, 404, { detail: 'user not found' });
          return;
        }
        sendJson(res, 200, { message: 'login ok', user: found });
      } catch {
        sendJson(res, 400, { detail: 'invalid json' });
      }
    });
    return;
  }

  if (req.method === 'POST' && url.pathname === '/logs') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const item = {
          id: getNextId(),
          user: payload.user || 'unknown',
          date: payload.date || new Date().toISOString().slice(0, 10),
          title: payload.title || '새 업무',
          content: payload.content || '',
        };
        addLog(item);

        if (Array.isArray(payload.attachments)) {
          payload.attachments.forEach(file => {
            addAttachment({
              id: Date.now() + Math.floor(Math.random() * 1000),
              logId: item.id,
              fileName: file.fileName,
              filePath: file.filePath,
            });
          });
        }

        sendJson(res, 201, { message: 'created', item });
      } catch {
        sendJson(res, 400, { detail: 'invalid json' });
      }
    });
    return;
  }

  sendJson(res, 404, { error: 'not found' });
});

server.listen(8000, '127.0.0.1', () => {
  console.log('Backend server running on http://127.0.0.1:8000');
});
