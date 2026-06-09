import http from 'node:http';
import { login } from './auth/login.js';

const PORT = process.env.PORT ?? 3000;

/**
 * 요청 본문을 JSON으로 파싱한다.
 * @param {import('node:http').IncomingMessage} req - HTTP 요청
 * @returns {Promise<object>} 파싱된 JSON 객체
 */
async function readJsonBody(req) {
  const chunks = [];

  for await (const chunk of req) {
    chunks.push(chunk);
  }

  const raw = Buffer.concat(chunks).toString('utf8');
  return raw ? JSON.parse(raw) : {};
}

/**
 * JSON 응답을 전송한다.
 * @param {import('node:http').ServerResponse} res - HTTP 응답
 * @param {number} status - 상태 코드
 * @param {object} body - 응답 본문
 */
function sendJson(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(body));
}

/**
 * HTTP 서버를 생성한다.
 * @returns {import('node:http').Server} HTTP 서버 인스턴스
 */
export function createServer() {
  return http.createServer(async (req, res) => {
    if (req.method === 'POST' && req.url === '/api/login') {
      try {
        const body = await readJsonBody(req);
        const result = login(body);
        sendJson(res, result.status, result.body);
        return;
      } catch {
        sendJson(res, 400, { success: false, message: '요청 본문이 올바른 JSON이 아닙니다.' });
        return;
      }
    }

    sendJson(res, 404, { success: false, message: '요청한 API를 찾을 수 없습니다.' });
  });
}

if (import.meta.url === `file://${process.argv[1].replace(/\\/g, '/')}`) {
  createServer().listen(PORT, () => {
    console.log(`Smithery API server running on http://localhost:${PORT}`);
  });
}
