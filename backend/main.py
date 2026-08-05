from http.server import BaseHTTPRequestHandler, HTTPServer
import json
from urllib.parse import urlparse

logs = [
    {"id": 1, "user": "홍길동", "date": "2026-08-05", "title": "업무 일지 예시", "content": "프로젝트 기획 회의 진행"},
    {"id": 2, "user": "김철수", "date": "2026-08-05", "title": "진행 상황 보고", "content": "모듈 테스트 완료"},
]

users = [
    {"id": 1, "name": "홍길동", "role": "admin"},
    {"id": 2, "name": "김철수", "role": "member"},
]

class Handler(BaseHTTPRequestHandler):
    def _send_json(self, status, data):
        body = json.dumps(data).encode('utf-8')
        self.send_response(status)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == '/health':
            self._send_json(200, {"status": "ok"})
        elif parsed.path == '/logs':
            self._send_json(200, {"items": logs})
        elif parsed.path == '/users':
            self._send_json(200, {"items": users})
        else:
            self._send_json(404, {"error": "not found"})

    def do_POST(self):
        parsed = urlparse(self.path)
        if parsed.path == '/logs':
            length = int(self.headers.get('Content-Length', 0))
            body = self.rfile.read(length)
            payload = json.loads(body.decode('utf-8'))
            new_log = {
                "id": len(logs) + 1,
                "user": payload.get('user', 'unknown'),
                "date": payload.get('date', '2026-08-05'),
                "title": payload.get('title', '새 업무'),
                "content": payload.get('content', ''),
            }
            logs.append(new_log)
            self._send_json(201, {"message": "created", "item": new_log})
        else:
            self._send_json(404, {"error": "not found"})

    def log_message(self, format, *args):
        return

if __name__ == '__main__':
    server = HTTPServer(('127.0.0.1', 8000), Handler)
    print('Backend server running on http://127.0.0.1:8000')
    server.serve_forever()
