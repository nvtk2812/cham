import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import {
  applySystemReducedMotion,
  createInitialMotionState,
  getEffectiveMotion,
  subscribeSystemReducedMotion,
  toggleUserMotion,
} from '../src/motion.ts';

function createFakeMediaQuery(initialMatches) {
  const listeners = new Set();
  return {
    matches: initialMatches,
    addEventListener(type, listener) {
      if (type === 'change') {
        listeners.add(listener);
      }
    },
    removeEventListener(type, listener) {
      if (type === 'change') {
        listeners.delete(listener);
      }
    },
    emit(nextMatches) {
      this.matches = nextMatches;
      for (const listener of listeners) {
        listener({ matches: nextMatches });
      }
    },
    listenerCount() {
      return listeners.size;
    },
  };
}

test('BUG-001: mặc định tắt chuyển động khi thiết bị bật prefers-reduced-motion', () => {
  const state = createInitialMotionState(true);
  assert.equal(getEffectiveMotion(state), false);
});

test('BUG-001: mặc định bật chuyển động khi thiết bị không bật prefers-reduced-motion', () => {
  const state = createInitialMotionState(false);
  assert.equal(getEffectiveMotion(state), true);
});

test('BUG-001: người dùng chủ động bấm nút khi máy bật giảm chuyển động sẽ bật thật và CSS không chặn ngầm', () => {
  const initial = createInitialMotionState(true);
  const toggledOn = toggleUserMotion(initial);
  assert.equal(getEffectiveMotion(toggledOn), true);

  const toggledBackOff = toggleUserMotion(toggledOn);
  assert.equal(getEffectiveMotion(toggledBackOff), false);

  const css = readFileSync(new URL('../src/style.css', import.meta.url), 'utf8');
  assert.equal(
    css.includes('@media (prefers-reduced-motion: reduce)'),
    false,
    'CSS không được ghi đè ngầm animation: none lên .is-animated làm lệch trạng thái nút',
  );
});

test('BUG-001: khi đổi cài đặt hệ thống lúc đang mở trang, trạng thái tự đồng bộ theo thiết bị', () => {
  const mql = createFakeMediaQuery(false);
  let state = createInitialMotionState(mql.matches);
  assert.equal(getEffectiveMotion(state), true);

  const unsubscribe = subscribeSystemReducedMotion((reduced) => {
    state = applySystemReducedMotion(reduced);
  }, mql);

  assert.equal(mql.listenerCount(), 1);

  // Hệ thống bật giảm chuyển động lúc đang mở trang -> tắt ngay
  mql.emit(true);
  assert.equal(getEffectiveMotion(state), false);

  // Người dùng chủ động bật lại -> bật
  state = toggleUserMotion(state);
  assert.equal(getEffectiveMotion(state), true);

  // Hệ thống tiếp tục gửi sự kiện giảm chuyển động -> reset override, đồng bộ theo hệ thống
  mql.emit(true);
  assert.equal(getEffectiveMotion(state), false);

  // Hệ thống tắt giảm chuyển động -> bật lại
  mql.emit(false);
  assert.equal(getEffectiveMotion(state), true);

  unsubscribe();
  assert.equal(mql.listenerCount(), 0);
});
