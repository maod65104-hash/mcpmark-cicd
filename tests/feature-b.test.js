import { featureB } from '../src/feature-b.js';

describe('featureB', () => {
  test('returns a stable string', () => {
    expect(featureB()).toBe('feature-b:B');
  });
});
