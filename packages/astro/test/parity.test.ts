import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { beforeAll, describe, expect, it } from 'vitest';
import { caseNames, cases } from '../../../test/parity/cases.ts';
import { normalize } from '../../../test/parity/normalize.ts';
import Fixture from './Fixture.astro';

let container: AstroContainer;
beforeAll(async () => {
  container = await AstroContainer.create();
});

describe('Astro の部品は見本と同じ HTML を出す', () => {
  it.each(caseNames)('%s', async (name) => {
    const html = await container.renderToString(Fixture, { props: { name }, locals: name === 'paginationJa' ? { nvLocale: 'ja' } : {} });
    expect(normalize(html)).toBe(normalize(cases[name]));
  });
});
