import { renderToString } from '@solidjs/web';
import { describe, expect, it } from 'vitest';
import { caseNames, cases } from '../../../test/parity/cases.ts';
import { normalize } from '../../../test/parity/normalize.ts';
import { fixtures } from './fixtures.tsx';

describe('Solid の部品は見本と同じ HTML を出す', () => {
  it.each(caseNames)('%s', (name) => {
    expect(normalize(renderToString(fixtures[name]))).toBe(normalize(cases[name]));
  });
});
