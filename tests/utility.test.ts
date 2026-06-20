import { describe, it, expect } from 'vitest';
import { normalizeText, shouldSkipOption, isSearchField } from '@/utils/dom';
import { pick, randomInt, digits, slugify } from '@/utils/random';

describe('utils/dom', () => {
  it('normalizes camelCase and snake_case', () => {
    expect(normalizeText('billing_address_1')).toBe('billing address 1');
    expect(normalizeText('firstName')).toBe('first name');
  });

  it('skips placeholder select options', () => {
    expect(shouldSkipOption('Select...')).toBe(true);
    expect(shouldSkipOption('Choose...')).toBe(true);
    expect(shouldSkipOption('Please Select')).toBe(true);
    expect(shouldSkipOption('California')).toBe(false);
  });

  it('detects search fields', () => {
    const search = document.createElement('input');
    search.type = 'search';
    search.placeholder = 'Search...';
    expect(isSearchField(search)).toBe(true);

    const name = document.createElement('input');
    name.name = 'manufacturerName';
    name.placeholder = 'Enter manufacturer name';
    expect(isSearchField(name)).toBe(false);

    const sidebarSearch = document.createElement('input');
    sidebarSearch.placeholder = 'Search...';
    expect(isSearchField(sidebarSearch)).toBe(true);
  });
});

describe('utils/random', () => {
  it('pick returns element from array', () => {
    const result = pick(['a', 'b', 'c']);
    expect(['a', 'b', 'c']).toContain(result);
  });

  it('randomInt stays in bounds', () => {
    for (let i = 0; i < 50; i++) {
      const n = randomInt(5, 10);
      expect(n).toBeGreaterThanOrEqual(5);
      expect(n).toBeLessThanOrEqual(10);
    }
  });

  it('digits generates correct length', () => {
    expect(digits(6)).toHaveLength(6);
    expect(digits(6)).toMatch(/^\d+$/);
  });

  it('slugify creates email-safe slug', () => {
    expect(slugify('John Doe')).toBe('john.doe');
  });
});
