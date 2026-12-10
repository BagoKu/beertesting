import { abvRangeFor, formatAbv } from './beer';

describe('domaine bière', () => {
  it('formate l\'ABV', () => expect(formatAbv(5.5)).toBe('5.5% ABV'));

  it.each([
    ['light', { abvLt: 5 }],
    ['medium', { abvGt: 5, abvLt: 7 }],
    ['strong', { abvGt: 7 }],
    ['', {}],
  ] as const)('convertit la force « %s » en bornes d\'ABV', (strength, range) => {
    expect(abvRangeFor(strength)).toEqual(range);
  });
});
