const apiBase = 'http://127.0.0.1:8000';

async function loadAdminData() {
  const summaryResponse = await fetch(`${apiBase}/admin/summary`);
  const summary = await summaryResponse.json();
  document.getElementById('admin-summary').innerHTML = `
    <p>총 사용자 수: ${summary.total}</p>
    <p>관리자 수: ${summary.admins}</p>
    <p>일반 사용자 수: ${summary.members}</p>
  `;

  const usersResponse = await fetch(`${apiBase}/users`);
  const usersData = await usersResponse.json();
  const list = document.getElementById('admin-users');
  list.innerHTML = '';

  usersData.items.forEach((user) => {
    const item = document.createElement('div');
    item.className = 'log-item';
    item.innerHTML = `<strong>${user.name}</strong> - ${user.role}`;
    list.appendChild(item);
  });
}

loadAdminData();
