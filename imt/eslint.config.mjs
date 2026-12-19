import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig([
  ...tseslint.configs.recommended,
  {
    rules: {
      // `_name` marks a value that is deliberately unused.
      '@typescript-eslint/no-unused-vars': [
        'error',
        { varsIgnorePattern: '^_', argsIgnorePattern: '^_' },
      ],
    },
  },
  globalIgnores([
    '.astro/**',
    'dist/**',
    '.vercel/**',
    'test-results/**',
    'bench/**',
  ]),
]);
