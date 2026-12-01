"use client";

import {
  AlertTriangle,
  DollarSign,
  Package,
  ShoppingCart,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import QuickActions from "@/components/web/admin/quick-actions";
import StatCard from "@/components/web/admin/stat-card";
import LoadingSpinner from "@/components/web/loading-spinner";
import { useAdminDashboard } from "@/hooks/query-hooks/admin/use-admin-dashboard";

const formatRevenue = (amount: number) =>
  new Intl.NumberFormat("en-NP", {
    style: "currency",
    currency: "NPR",
    maximumFractionDigits: 2,
  }).format(amount);

export default function AdminDashboard() {
  const { data, isLoading, isError, refetch } = useAdminDashboard();
  const dashboard = data?.data;

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (isError || !dashboard) {
    return (
      <div className="space-y-4 py-16 text-center">
        <p className="text-red-600">Unable to load platform metrics.</p>
        <Button variant="outline" onClick={() => void refetch()}>
          Try again
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">Platform overview</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Monitor store performance, orders, inventory, and customers.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Products"
          value={dashboard.totalProducts.toLocaleString()}
          description="Products in the catalog"
          icon={Package}
        />
        <StatCard
          title="Total Orders"
          value={dashboard.totalOrders.toLocaleString()}
          description="Orders placed"
          icon={ShoppingCart}
        />
        <StatCard
          title="Sales Revenue"
          value={formatRevenue(dashboard.totalRevenue)}
          description="Excludes cancelled and refunded orders"
          icon={DollarSign}
        />
        <StatCard
          title="Registered Users"
          value={dashboard.totalUsers.toLocaleString()}
          description="Registered platform users"
          icon={Users}
        />
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="flex items-center gap-4 rounded-lg border border-black/10 bg-white p-5 dark:bg-slate-900">
          <div className="rounded-md bg-amber-100 p-3 text-amber-700 dark:bg-amber-950 dark:text-amber-300">
            <ShoppingCart className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Orders requiring attention</p>
            <p className="text-2xl font-bold">{dashboard.pendingOrders.toLocaleString()}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Currently pending</p>
          </div>
        </div>
        <div className="flex items-center gap-4 rounded-lg border border-black/10 bg-white p-5 dark:bg-slate-900">
          <div className="rounded-md bg-red-100 p-3 text-red-700 dark:bg-red-950 dark:text-red-300">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Low or empty inventory</p>
            <p className="text-2xl font-bold">{dashboard.lowStockProducts.toLocaleString()}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Products with 10 or fewer in stock</p>
          </div>
        </div>
      </section>

      <QuickActions />
    </div>
  );
}
