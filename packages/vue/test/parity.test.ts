import { createSSRApp } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { describe, expect, it } from 'vitest';
import { caseNames, cases } from '../../../test/parity/cases.ts';
import { normalize } from '../../../test/parity/normalize.ts';
import { fixtures } from './fixtures.ts';

describe('Vue の部品は見本と同じ HTML を出す', () => {
  it.each(caseNames)('%s', async (name) => {
    const html = await renderToString(createSSRApp({ render: fixtures[name] }));
    expect(normalize(html)).toBe(normalize(cases[name]));
  });
});
