const http = require('http');
const { URL } = require('url');

const users = [
  { id: 1, name: '홍길동', role: 'admin' },
  { id: 2, name: '김철수', role: 'member' },
];

const logs = [
  { id: 1, user: '홍길동', date: '2026-08-05', title: '업무 일지 예시', content: '프로젝트 기획 회의 진행' },
  { id: 2, user: '김철수', date: '2026-08-05', title: '진행 상황 보고', content: '모듈 테스트 완료' },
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
    sendJson(res, 200, { items: users });
    return;
  }

  if (req.method === 'GET' && url.pathname === '/logs') {
    sendJson(res, 200, { items: logs });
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
          id: logs.length + 1,
          user: payload.user || 'unknown',
          date: payload.date || new Date().toISOString().slice(0, 10),
          title: payload.title || '새 업무',
          content: payload.content || '',
        };
        logs.push(item);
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
