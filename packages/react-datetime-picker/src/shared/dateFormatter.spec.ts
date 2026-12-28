import { describe, expect, it } from 'vitest';

import { formatDateToParts } from './dateFormatter.js';

describe('formatDateToParts', () => {
  it('returns proper full numeric date', () => {
    const date = new Date(2017, 1, 1);

    const formattedDate = formatDateToParts('en-US', date);

    expect(formattedDate).toEqual([
      { type: 'month', value: '2' },
      { type: 'literal', value: '/' },
      { type: 'day', value: '1' },
      { type: 'literal', value: '/' },
      { type: 'year', value: '2017' },
    ]);
  });
});
