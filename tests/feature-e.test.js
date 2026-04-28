import { featureE } from '../src/feature-e.js';

describe('featureE', () => {
  test('returns a stable string', () => {
    expect(featureE()).toBe('feature-e:E');
  });
});
