import { featureA } from '../src/feature-a.js';

describe('featureA', () => {
  test('returns a stable string', () => {
    expect(featureA()).toBe('feature-a:A');
  });
});
