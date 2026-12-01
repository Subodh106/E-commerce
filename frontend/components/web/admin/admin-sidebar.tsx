"use client";

import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Tags,
  ArrowLeft,
  ShoppingBag,
  UserPlus,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  {
    name: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    name: "Products",
    href: "/admin/products",
    icon: Package,
  },
  {
    name: "Orders",
    href: "/admin/orders",
    icon: ShoppingCart,
  },
  {
    name: "Users",
    href: "/admin/users",
    icon: Users,
  },
  {
    name: "Categories",
    href: "/admin/categories",
    icon: Tags,
  },
  {
    name: "Register admin",
    href: "/admin/register",
    icon: UserPlus,
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-slate-950 dark:border-slate-100 bg-slate-100 dark:text-slate-100 dark:bg-slate-950">
      <div className="flex h-16 items-center border-b border-black/10 px-6 ">
        <div>
          <div className="flex items-center justify-items-center gap-2">
            <ShoppingBag className="size-5"/>
            <h1 className="text-lg font-bold">ShopHub</h1>
          </div>
          <p className="text-xs text-slate-950 dark:text-slate-100">
            Admin Panel
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 p-4">
        {navigation.map((item) => {
          const Icon = item.icon;

          const active =
            pathname === item.href ||
            (item.href !== "/admin" && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-md px-3 py-2.5  dark:text-slate-100
                dark:hover:bg-slate-800
                text-sm font-medium transition ${
                  active
                    ? "bg-slate-950 hover:bg-slate- text-slate-100 dark:bg-slate-800 dark:text-slate-100"
                    : "text-slate-950 hover:bg-slate-800 hover:text-slate-100"
                }`}
            >
              <Icon className="h-4 w-4" />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-black/10 p-4">
        <Link
          href="/home"
          className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm text-black/60 hover:bg-black/5 hover:text-black"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Store
        </Link>
      </div>
    </aside>
  );
}
