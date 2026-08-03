/**
 * Tanvion.net — Commitlint configuration
 * Enforces Conventional Commits across the monorepo.
 */
module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'feat', // New feature
        'fix', // Bug fix
        'docs', // Documentation only
        'style', // Formatting, no code change
        'refactor', // Code change that neither fixes a bug nor adds a feature
        'perf', // Performance improvement
        'test', // Adding/updating tests
        'build', // Build system or external dependencies
        'ci', // CI configuration
        'chore', // Other changes that don't modify src or test
        'revert', // Reverts a previous commit
        'db', // Database schema/migration changes
        'infra', // Infrastructure / Docker / deployment
      ],
    ],
    'scope-enum': [
      2,
      'always',
      [
        'api',
        'web',
        'mobile',
        'worker',
        'ui',
        'shared',
        'types',
        'config',
        'auth',
        'sdk',
        'map',
        'network',
        'logger',
        'validation',
        'prisma',
        'infra',
        'ci',
        'docs',
        'root',
      ],
    ],
    'subject-case': [2, 'never', ['sentence-case', 'start-case', 'pascal-case', 'upper-case']],
    'header-max-length': [2, 'always', 100],
    'body-max-line-length': [2, 'always', 100],
  },
};