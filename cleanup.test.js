// Extra tests added during the 2026 cleanup (not part of the original assignment).
// main.test.js is the instructor's and is unchanged.
const { getHardestHomework } = require('./main.js');

describe('getHardestHomework (ties)', () => {
  it('returns the first homework listed when two share the lowest score', () => {
    expect(getHardestHomework([
      { name: 'homework 1', averageScore: 5 },
      { name: 'homework 2', averageScore: 9 },
      { name: 'homework 3', averageScore: 5 },
    ])).toBe('homework 1');
  });

  it('works with a single homework', () => {
    expect(getHardestHomework([{ name: 'only one', averageScore: 70 }])).toBe('only one');
  });
});
