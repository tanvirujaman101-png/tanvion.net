/**
 * Tanvion.net — lint-staged configuration
 * Runs formatters and linters on staged files only.
 */
export default {
  '{apps,packages}/**/*.{ts,tsx,js,jsx}': ['prettier --write', 'eslint --fix'],
  '{apps,packages}/**/*.{json,md,yml,yaml}': ['prettier --write'],
  '**/*.prisma': ['prettier --write'],
  'package.json': ['prettier --write'],
};