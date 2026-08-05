const users = [
  { id: 1, name: '홍길동', role: 'admin' },
  { id: 2, name: '김철수', role: 'member' },
  { id: 3, name: '박영희', role: 'member' },
];

function getUsers() {
  return { items: users };
}

function getUserSummary() {
  return {
    total: users.length,
    admins: users.filter(user => user.role === 'admin').length,
    members: users.filter(user => user.role === 'member').length,
  };
}

module.exports = {
  getUsers,
  getUserSummary,
};
