"use client";

import Link from "next/link";
import { useAdminOrders } from "@/hooks/query-hooks/admin/use-admin-orders";
import { useUpdateAdminOrderStatus } from "@/hooks/query-hooks/admin/use-update-admin-order-status";
import type { OrderStatus } from "@/Types/order.types";
import LoadingSpinner from "@/components/web/loading-spinner";
import { Button } from "@/components/ui/button";

const orderStatuses: OrderStatus[] = [
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
  "Refunded",
];

const isOrderStatus = (value: string): value is OrderStatus =>
  orderStatuses.some((status) => status === value);

const formatPrice = (amount: number) =>
  new Intl.NumberFormat("en-NP", {
    style: "currency",
    currency: "NPR",
    maximumFractionDigits: 2,
  }).format(amount);

const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(date));

export default function AdminOrdersPage() {
  const { data, isLoading, isError, refetch } = useAdminOrders();
  const updateStatus = useUpdateAdminOrderStatus();
  const orders = data?.data ?? [];

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (isError) {
    return (
      <div className="space-y-4 py-16 text-center">
        <p className="text-red-600">Unable to load orders.</p>
        <Button variant="outline" onClick={() => void refetch()}>
          Try again
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">Order management</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Review customer orders and keep each order status up to date.
        </p>
      </header>

      <section className="overflow-hidden rounded-lg border border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left">
            <thead className="border-b border-slate-300 bg-slate-100 dark:border-slate-700 dark:bg-slate-800">
              <tr>
                <th className="px-5 py-4 text-sm font-semibold">Order</th>
                <th className="px-5 py-4 text-sm font-semibold">Customer</th>
                <th className="px-5 py-4 text-sm font-semibold">Date</th>
                <th className="px-5 py-4 text-sm font-semibold">Items</th>
                <th className="px-5 py-4 text-sm font-semibold">Total</th>
                <th className="px-5 py-4 text-sm font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-slate-200 last:border-0 dark:border-slate-800"
                >
                  <td className="px-5 py-4">
                    <Link
                      href={`/admin/orders/${order.id}`}
                      className="font-medium text-primary underline-offset-4 hover:underline"
                    >
                      #{order.id}
                    </Link>
                    <p className="text-xs text-slate-500">{order.trackingNumber}</p>
                  </td>
                  <td className="px-5 py-4 text-sm">Customer #{order.customerId}</td>
                  <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-400">
                    {formatDate(order.orderDate)}
                  </td>
                  <td className="px-5 py-4 text-sm">{order.orderItem.length}</td>
                  <td className="px-5 py-4 text-sm font-medium">
                    {formatPrice(order.totalAmount)}
                  </td>
                  <td className="px-5 py-4">
                    <label className="sr-only" htmlFor={`order-status-${order.id}`}>
                      Update order #{order.id} status
                    </label>
                    <select
                      id={`order-status-${order.id}`}
                      value={order.orderStatus}
                      disabled={updateStatus.isPending && updateStatus.variables?.orderId === order.id}
                      onChange={(event) => {
                        if (isOrderStatus(event.target.value)) {
                          updateStatus.mutate({
                            orderId: order.id,
                            status: event.target.value,
                          });
                        }
                      }}
                      className="rounded-md border border-slate-300 bg-white px-2 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
                    >
                      {orderStatuses.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-sm text-slate-500">
                    No orders have been placed yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
