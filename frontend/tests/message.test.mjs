import assert from 'node:assert/strict';
import test from 'node:test';
import { analyzeMessage } from '../src/message.ts';

test('TC-002: bản nháp chỉ có khoảng trắng được tính là trống', () => {
  for (const draft of ['', '  \t\r\n \n']) {
    assert.deepEqual(analyzeMessage(draft), { text: '', count: 0, error: 'empty' });
  }
});

test('TC-003: chấp nhận 1 và 240, giữ đủ 241 ký tự khi báo lỗi', () => {
  for (const size of [1, 240, 241]) {
    const text = 'Ừ'.repeat(size);
    assert.deepEqual(analyzeMessage(text), {
      text, count: size, error: size > 240 ? 'tooLong' : null,
    });
  }
});

test('TC-008: mỗi emoji ghép, chữ có dấu tổ hợp và LF tính một ký tự', () => {
  const text = '👩🏽‍💻👨‍👩‍👧‍👦\na\u0306\u0301';
  assert.deepEqual(analyzeMessage(text), { text, count: 4, error: null });
});

test('TC-011: chuẩn hóa từng dòng trước khi đếm, giữ khoảng cách trong câu', () => {
  const draft = '\r\n  A  B \r C\t\n \n\n\n\n\n D \n';
  assert.deepEqual(analyzeMessage(draft), { text: 'A  B\nC\n\nD', count: 9, error: null });
});
