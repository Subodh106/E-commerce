"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, Menu, ShoppingBag, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ModeToggle } from "./mode-toggle";
import { useCurrentUser } from "@/hooks/query-hooks/auth/use-current-user";
import { useLogout } from "@/hooks/query-hooks/auth/use-auth-mutations";
import { getBackendErrorMessage } from "@/lib/api-errors";
import { toast } from "sonner";

const navItems = [
  { name: "Home", href: "/home" },
  { name: "Shop", href: "/products" },
];

export function Navbar() {
  const router = useRouter();
  const { data: user } = useCurrentUser();
  const logout = useLogout();

  const handleLogout = async () => {
    try {
      const response = await logout.mutateAsync();
      toast.success(response.message);
      router.replace("/login");
    } catch (error: unknown) {
      toast.error(getBackendErrorMessage(error, "Unable to log out."));
    }
  };

  const logoutButton = (
    <Button
      type="button"
      variant="outline"
      onClick={() => void handleLogout()}
      disabled={logout.isPending}
    >
      <LogOut className="size-4" />
      {logout.isPending ? "Signing out..." : "Log out"}
    </Button>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-backdrop-filter:bg-white/80 dark:bg-slate-950">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Sheet>
          <SheetTrigger aria-label="Open navigation menu">
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent side="left" className="w-72">
            <div className="flex h-full flex-col">
              <Link href="/home" className="flex items-center gap-2 text-xl font-bold">
                <ShoppingBag className="size-5" />
                ShopHub
              </Link>
              <nav className="mt-10 flex flex-col gap-2">
                {navItems.map((item) => (
                  <SheetClose key={item.href}>
                    <Link href={item.href} className="rounded-md px-3 py-2 text-sm font-medium hover:bg-muted">
                      {item.name}
                    </Link>
                  </SheetClose>
                ))}
                {user?.role === "ADMIN" && (
                  <SheetClose>
                    <Link href="/admin" className="rounded-md px-3 py-2 text-sm font-medium hover:bg-muted">
                      Admin dashboard
                    </Link>
                  </SheetClose>
                )}
              </nav>
              <div className="mt-auto space-y-3 border-t pt-6">
                <SheetClose>
                  <Link href="/cart" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-muted">
                    <ShoppingCart className="size-4" />
                    Cart
                  </Link>
                </SheetClose>
                {logoutButton}
              </div>
            </div>
          </SheetContent>
        </Sheet>

        <Link href="/home" className="flex shrink-0 items-center gap-2 text-lg font-bold md:text-xl">
          <ShoppingBag className="size-5" />
          <span>ShopHub</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.name}
            </Link>
          ))}
          {user?.role === "ADMIN" && (
            <Link href="/admin" className="text-sm font-medium text-muted-foreground hover:text-foreground">
              Admin
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-2">
          <ModeToggle />
          <Link href="/cart" aria-label="View cart" className="rounded-lg p-2 hover:bg-muted">
            <ShoppingCart className="size-5" />
          </Link>
          <div className="hidden md:block">{logoutButton}</div>
        </div>
      </div>
    </header>
  );
}
