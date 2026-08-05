const apiBase = 'http://127.0.0.1:8000';

async function loadLogs() {
  const response = await fetch(`${apiBase}/logs`);
  const data = await response.json();
  const list = document.getElementById('log-list');
  list.innerHTML = '';

  data.items.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'log-item';
    card.innerHTML = `
      <strong>${item.title}</strong><br />
      작성자: ${item.user}<br />
      날짜: ${item.date}<br />
      내용: ${item.content}
    `;
    list.appendChild(card);
  });
}

document.getElementById('login-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.getElementById('username').value;
  document.getElementById('login-message').textContent = `${name}님, 로그인 상태로 시작합니다.`;
});

document.getElementById('log-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const payload = {
    user: document.getElementById('log-user').value,
    date: document.getElementById('log-date').value,
    title: document.getElementById('log-title').value,
    content: document.getElementById('log-content').value,
  };

  const response = await fetch(`${apiBase}/logs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await response.json();
  document.getElementById('form-message').textContent = data.message;
  loadLogs();
});

loadLogs();
