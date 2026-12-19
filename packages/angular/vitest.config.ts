import { configDefaults, defineProject } from 'vitest/config';

// Angular の部品は ngc でコンパイルしてから動かす（JIT ではシグナルの入力を読めない）。出力は node_modules/.test に置く
export default defineProject({
  test: {
    name: 'angular',
    include: ['node_modules/.test/packages/angular/test/**/*.test.js'],
    exclude: configDefaults.exclude.filter((p) => !p.includes('node_modules')),
  },
});
