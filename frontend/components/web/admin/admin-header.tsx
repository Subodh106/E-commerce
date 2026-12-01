"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "../mode-toggle";
import { useLogout } from "@/hooks/query-hooks/auth/use-auth-mutations";
import { getBackendErrorMessage } from "@/lib/api-errors";
import { toast } from "sonner";

export default function AdminHeader() {
  const router = useRouter();
  const logout = useLogout();

  const handleLogout = async () => {
    try {
      const response = await logout.mutateAsync();
      toast.success(response.message);
      router.replace("/admin/login");
    } catch (error: unknown) {
      toast.error(getBackendErrorMessage(error, "Unable to log out."));
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-end gap-4 border-b border-black/10 bg-white px-6 dark:bg-slate-950 dark:text-white">
      <ModeToggle />
      <Button
        type="button"
        variant="outline"
        onClick={() => void handleLogout()}
        disabled={logout.isPending}
      >
        <LogOut className="size-4" />
        {logout.isPending ? "Signing out..." : "Log out"}
      </Button>
    </header>
  );
}
