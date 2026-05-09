import type { AuthRole, AuthUser } from "@/lib/auth";

type PermissionDecision = {
  allowed: boolean;
  redirectTo: string;
};

const INTERNAL_ALLOWED_PATHS = [
  "/workspace",
  "/workspace/agronova-ops",
  "/workspace/trimmeado",
];

export function canAccessPath(user: AuthUser, pathname: string): PermissionDecision {
  if (user.role === "admin") {
    return {
      allowed: true,
      redirectTo: "/dashboard",
    };
  }

  const normalizedPathname =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname;

  const allowed = INTERNAL_ALLOWED_PATHS.some(
    (path) =>
      normalizedPathname === path || normalizedPathname.startsWith(`${path}/`)
  );

  return {
    allowed,
    redirectTo: "/workspace",
  };
}

export function canSeeAdminNavigation(role: AuthRole) {
  return role === "admin";
}
