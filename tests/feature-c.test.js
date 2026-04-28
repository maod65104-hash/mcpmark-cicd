import { featureC } from '../src/feature-c.js';

describe('featureC', () => {
  test('returns a stable string', () => {
    expect(featureC()).toBe('feature-c:C');
  });
});
