import { render } from 'svelte/server';
import { describe, expect, it } from 'vitest';
import { caseNames, cases } from '../../../test/parity/cases.ts';
import { normalize } from '../../../test/parity/normalize.ts';
import Fixture from './Fixture.svelte';

describe('Svelte の部品は見本と同じ HTML を出す', () => {
  it.each(caseNames)('%s', (name) => {
    expect(normalize(render(Fixture, { props: { name } }).body)).toBe(normalize(cases[name]));
  });
});
