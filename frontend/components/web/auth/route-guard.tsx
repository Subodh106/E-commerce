"use client";

import axios from "axios";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useCurrentUser } from "@/hooks/query-hooks/auth/use-current-user";

const publicPaths = new Set(["/login", "/signup", "/admin/login"]);

export function RouteGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isPublicPath = publicPaths.has(pathname);
  const isAdminPath = pathname === "/admin" || pathname.startsWith("/admin/");
  const requiresAdmin = isAdminPath && pathname !== "/admin/login";
  const currentUser = useCurrentUser(!isPublicPath);
  const isUnauthorized =
    axios.isAxiosError(currentUser.error) && currentUser.error.response?.status === 401;

  useEffect(() => {
    if (isPublicPath || currentUser.isPending) {
      return;
    }

    if (isUnauthorized) {
      router.replace(requiresAdmin ? "/admin/login" : "/login");
      return;
    }

    if (currentUser.data && requiresAdmin && currentUser.data.role !== "ADMIN") {
      router.replace("/home");
    }
  }, [
    currentUser.data,
    currentUser.isPending,
    isPublicPath,
    isUnauthorized,
    requiresAdmin,
    router,
  ]);

  if (isPublicPath) {
    return children;
  }

  if (currentUser.isPending || isUnauthorized || (requiresAdmin && currentUser.data?.role !== "ADMIN")) {
    return (
      <div className="flex min-h-screen items-center justify-center" role="status">
        Checking access...
      </div>
    );
  }

  if (currentUser.isError) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4" role="alert">
        <p>Unable to verify your account. Please try again.</p>
        <Button type="button" variant="outline" onClick={() => void currentUser.refetch()}>
          Retry
        </Button>
      </div>
    );
  }

  return children;
}
