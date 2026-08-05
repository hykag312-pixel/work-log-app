const apiBase = 'http://127.0.0.1:8000';

async function loadLogs() {
  const response = await fetch(`${apiBase}/logs`);
  const data = await response.json();
  const list = document.getElementById('log-list');
  list.innerHTML = '';

  data.items.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'log-item';
    const attachmentHtml = (item.attachments || []).map(file => `<div>첨부파일: ${file.fileName}</div>`).join('');
    card.innerHTML = `
      <strong>${item.title}</strong><br />
      작성자: ${item.user}<br />
      날짜: ${item.date}<br />
      내용: ${item.content}<br />
      ${attachmentHtml}
    `;
    list.appendChild(card);
  });
}

document.getElementById('log-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const payload = {
    user: document.getElementById('log-user').value,
    date: document.getElementById('log-date').value,
    title: document.getElementById('log-title').value,
    content: document.getElementById('log-content').value,
    attachments: [
      { fileName: 'sample.txt', filePath: '/uploads/sample.txt' },
    ],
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
