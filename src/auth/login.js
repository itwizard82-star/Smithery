/**
 * 사용자 인증 정보를 검증한다.
 * @param {string} username - 사용자 아이디
 * @param {string} password - 비밀번호
 * @returns {boolean} 인증 성공 여부
 */
export function validateCredentials(username, password) {
  return username === 'admin' && password === 'password123';
}

/**
 * 로그인 요청을 처리하고 인증 결과를 반환한다.
 * @param {{ username?: string, password?: string }} body - 로그인 요청 본문
 * @returns {{ status: number, body: object }} HTTP 응답 페이로드
 */
export function login(body) {
  const { username, password } = body ?? {};

  if (!username || !password) {
    return {
      status: 400,
      body: { success: false, message: 'username과 password는 필수입니다.' },
    };
  }

  if (!validateCredentials(username, password)) {
    return {
      status: 401,
      body: { success: false, message: '아이디 또는 비밀번호가 올바르지 않습니다.' },
    };
  }

  return {
    status: 200,
    body: {
      success: true,
      message: '로그인 성공',
      token: `mock-token-${username}`,
      user: { username },
    },
  };
}
