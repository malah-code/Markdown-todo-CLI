import test from 'node:test';
import assert from 'node:assert';
import { truncate } from '../src/truncate.js';

test('returns string unchanged if length is less than or equal to maxLen', () => {
  assert.strictEqual(truncate('hello', 5), 'hello');
  assert.strictEqual(truncate('hi', 5), 'hi');
});

test('slices and appends ... if length exceeds maxLen', () => {
  assert.strictEqual(truncate('hello world', 8), 'hello...');
  assert.strictEqual(truncate('testing', 5), 'te...');
});
