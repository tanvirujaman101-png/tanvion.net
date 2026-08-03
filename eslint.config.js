/**
 * Tanvion.net — Root ESLint Configuration (flat config, ESLint 9)
 *
 * Root config extends the shared `@tanvion/eslint-config` base package.
 * Individual apps/packages provide their own `eslint.config.js` that
 * extends this root or the shared base directly.
 */
const base = require('@tanvion/eslint-config');

module.exports = [
  ...base,
  {
    files: ['**/*.ts', '**/*.tsx'],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.base.json', './**/tsconfig.json'],
      },
    },
  },
];