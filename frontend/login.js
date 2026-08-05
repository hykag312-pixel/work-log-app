const apiBase = 'http://127.0.0.1:8000';

document.getElementById('login-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const name = document.getElementById('username').value.trim();

  const response = await fetch(`${apiBase}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  });

  const data = await response.json();
  const message = document.getElementById('login-message');

  if (response.ok) {
    message.textContent = `${data.user.name}님, 로그인 성공`;
  } else {
    message.textContent = data.detail || '로그인 실패';
  }
});
