import { configs as perfectionistConfigs } from 'eslint-plugin-perfectionist';
import { defineConfig } from 'oxlint';

export default defineConfig({
  categories: {
    correctness: 'error',
    pedantic: 'warn',
    perf: 'error',
    restriction: 'off',
    style: 'error',
    suspicious: 'warn',
  },
  env: {
    browser: true,
    builtin: true,
    node: true,
    vitest: true,
  },
  jsPlugins: ['eslint-plugin-perfectionist'],
  options: {
    denyWarnings: true,
    typeAware: true,
    typeCheck: true,
  },
  plugins: ['import', 'jsdoc', 'jsx-a11y', 'node', 'oxc', 'promise', 'typescript', 'unicorn', 'vitest'],
  rules: {
    ...perfectionistConfigs['recommended-alphabetical'].rules,
    curly: 'error',
    'eslint/no-unused-vars': 'error',
    'eslint/sort-imports': 'off',
    'eslint/sort-keys': 'error',
    'import/no-cycle': [
      'error',
      {
        maxDepth: 3,
      },
    ],
    'no-magic-numbers': [
      'error',
      {
        enforceConst: true,
        ignoreEnums: true,
      },
    ],
    'perfectionist/sort-imports': 'off',
  },
});
