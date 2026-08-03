/**
 * Tanvion.net — User Entity (scaffold)
 *
 * In Phase 07 this will be replaced with the full Prisma-backed User entity.
 */
export type User = {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  roles: string[];
  permissions: string[];
  status: 'active' | 'inactive' | 'suspended';
  createdAt: string;
  updatedAt: string;
};