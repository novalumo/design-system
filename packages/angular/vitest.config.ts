import { configDefaults, defineProject } from 'vitest/config';

// Angular components run after compiling with ngc (JIT can't read signal inputs). The output goes to node_modules/.test
export default defineProject({
  test: {
    name: 'angular',
    include: ['node_modules/.test/packages/angular/test/**/*.test.js'],
    exclude: configDefaults.exclude.filter((p) => !p.includes('node_modules')),
  },
});
