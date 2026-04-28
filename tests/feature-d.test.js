import { featureD } from '../src/feature-d.js';

describe('featureD', () => {
  test('returns a stable string', () => {
    expect(featureD()).toBe('feature-d:D');
  });
});
