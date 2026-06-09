import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { login } from './login.js';

describe('login', () => {
  it('유효한 자격 증명으로 로그인에 성공한다', () => {
    const result = login({ username: 'admin', password: 'password123' });

    assert.equal(result.status, 200);
    assert.equal(result.body.success, true);
    assert.match(result.body.token, /^mock-token-admin$/);
  });

  it('잘못된 자격 증명이면 401을 반환한다', () => {
    const result = login({ username: 'admin', password: 'wrong' });

    assert.equal(result.status, 401);
    assert.equal(result.body.success, false);
  });

  it('필수 필드가 없으면 400을 반환한다', () => {
    const result = login({ username: 'admin' });

    assert.equal(result.status, 400);
    assert.equal(result.body.success, false);
  });
});
