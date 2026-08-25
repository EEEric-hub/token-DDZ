import test from 'node:test';
import assert from 'node:assert/strict';
import { advanceSecretTap } from '../src/secretTrigger.js';

test('隐藏触发必须连续点击七次且触发后重新计数', () => {
  let state = { count: 0, lastAt: 0 };
  for (let index = 0; index < 6; index += 1) {
    const result = advanceSecretTap(state, 1000 + index * 100);
    assert.equal(result.triggered, false);
    state = result.state;
  }
  const seventh = advanceSecretTap(state, 1600);
  assert.equal(seventh.triggered, true);
  assert.deepEqual(seventh.state, { count: 0, lastAt: 0 });
  const next = advanceSecretTap(seventh.state, 1700);
  assert.equal(next.triggered, false);
  assert.equal(next.state.count, 1);
});

test('点击间隔超过九百毫秒会重新从一次计数', () => {
  const first = advanceSecretTap({ count: 5, lastAt: 1000 }, 2001);
  assert.equal(first.triggered, false);
  assert.equal(first.state.count, 1);
});
