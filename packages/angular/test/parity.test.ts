// @vitest-environment node
// Load the JIT compiler before anything else, to run the partially compiled @angular/common
import '@angular/compiler';
import { describe, expect, it } from 'vitest';
import { caseNames, cases } from '../../../test/parity/cases.ts';
import { normalize } from '../../../test/parity/normalize.ts';
import { provideNvLocale } from '../src/index.ts';
import { CASE, Fixture } from './fixtures.ts';
import { render } from './render.ts';

describe('Angular の部品は見本と同じ HTML を出す', () => {
  it.each(caseNames)('%s', async (name) => {
    const html = await render(Fixture, [{ provide: CASE, useValue: name }, ...(name === 'paginationJa' ? [provideNvLocale('ja')] : [])]);
    expect(normalize(html)).toBe(normalize(cases[name]));
  });
});
