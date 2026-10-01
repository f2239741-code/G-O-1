import { User, Role } from './user';

export interface JWTPayload {
  userId: string;
  email: string;
  role: Role;
  iat: number;
  exp: number;
}

export interface AuthSession {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
  user: User;
}

export interface AuthResponse {
  success: boolean;
  message?: string;
  session?: AuthSession;
  user?: User;
}

export interface PermissionMatrix {
  canAccessOracle: boolean;
  canPerformGrandSpread: boolean;
  canClaimFaucet: boolean;
  canStakeIgnis: boolean;
  canAccessAdmin: boolean;
  canPurgeMemory: boolean;
  canGenerateSigils: boolean;
}

export function getRolePermissions(role: Role): PermissionMatrix {
  switch (role) {
    case 'admin':
      return {
        canAccessOracle: true,
        canPerformGrandSpread: true,
        canClaimFaucet: true,
        canStakeIgnis: true,
        canAccessAdmin: true,
        canPurgeMemory: true,
        canGenerateSigils: true,
      };
    case 'hierophant':
      return {
        canAccessOracle: true,
        canPerformGrandSpread: true,
        canClaimFaucet: true,
        canStakeIgnis: true,
        canAccessAdmin: false,
        canPurgeMemory: false,
        canGenerateSigils: true,
      };
    case 'adept':
      return {
        canAccessOracle: true,
        canPerformGrandSpread: true,
        canClaimFaucet: true,
        canStakeIgnis: true,
        canAccessAdmin: false,
        canPurgeMemory: false,
        canGenerateSigils: true,
      };
    case 'initiate':
      return {
        canAccessOracle: true,
        canPerformGrandSpread: false,
        canClaimFaucet: true,
        canStakeIgnis: true,
        canAccessAdmin: false,
        canPurgeMemory: false,
        canGenerateSigils: true,
      };
    case 'guest':
    default:
      return {
        canAccessOracle: true,
        canPerformGrandSpread: false,
        canClaimFaucet: true,
        canStakeIgnis: false,
        canAccessAdmin: false,
        canPurgeMemory: false,
        canGenerateSigils: true,
      };
  }
}
