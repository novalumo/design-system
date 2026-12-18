/// <reference types="vitest/config" />
import { getViteConfig } from 'astro/config';

const root = import.meta.dirname;

export default getViteConfig({ root, test: { name: 'astro', root, include: ['test/**/*.test.ts'] } }, { root, logLevel: 'warn' });
