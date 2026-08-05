const logs = [
  { id: 1, user: '홍길동', date: '2026-08-05', title: '업무 일지 예시', content: '프로젝트 기획 회의 진행' },
  { id: 2, user: '김철수', date: '2026-08-05', title: '진행 상황 보고', content: '모듈 테스트 완료' },
];

module.exports = {
  logs,
  getNextId() {
    return logs.length + 1;
  },
  addLog(item) {
    logs.push(item);
    return item;
  },
};
