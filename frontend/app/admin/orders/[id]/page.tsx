"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import LoadingSpinner from "@/components/web/loading-spinner";
import { useAdminOrders } from "@/hooks/query-hooks/admin/use-admin-orders";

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

export default function AdminOrderDetailsPage() {
  const params = useParams<{ id: string }>();
  const orderId = Number(params.id);
  const { data, isLoading, isError, refetch } = useAdminOrders();
  const order = data?.data.find((item) => item.id === orderId);

  if (!Number.isSafeInteger(orderId) || orderId <= 0) {
    return <p className="py-16 text-center text-red-600">Invalid order ID.</p>;
  }

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (isError) {
    return (
      <div className="space-y-4 py-16 text-center">
        <p className="text-red-600">Unable to load order details.</p>
        <Button variant="outline" onClick={() => void refetch()}>
          Try again
        </Button>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="space-y-4 py-16 text-center">
        <p>Order #{orderId} was not found.</p>
        <Link href="/admin/orders" className="text-primary underline">
          Return to orders
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Link href="/admin/orders" className="text-sm text-primary underline">
            Back to orders
          </Link>
          <h1 className="mt-2 text-2xl font-bold tracking-tight">Order #{order.id}</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Tracking number: {order.trackingNumber}
          </p>
        </div>
        <span className="w-fit rounded-full bg-slate-200 px-3 py-1 text-sm font-medium dark:bg-slate-800">
          {order.orderStatus}
        </span>
      </header>

      <section className="grid gap-4 rounded-lg border border-slate-300 bg-white p-5 dark:border-slate-700 dark:bg-slate-900 sm:grid-cols-2">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">Customer</p>
          <p className="mt-1 font-medium">Customer #{order.customerId}</p>
        </div>
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">Order date</p>
          <p className="mt-1 font-medium">{formatDate(order.orderDate)}</p>
        </div>
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">Payment type</p>
          <p className="mt-1 font-medium">{order.paymentType}</p>
        </div>
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400">Last updated</p>
          <p className="mt-1 font-medium">{formatDate(order.updatedAt)}</p>
        </div>
      </section>

      <section className="overflow-hidden rounded-lg border border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left">
            <thead className="border-b border-slate-300 bg-slate-100 dark:border-slate-700 dark:bg-slate-800">
              <tr>
                <th className="px-5 py-4 text-sm font-semibold">Product</th>
                <th className="px-5 py-4 text-right text-sm font-semibold">Unit price</th>
                <th className="px-5 py-4 text-right text-sm font-semibold">Quantity</th>
                <th className="px-5 py-4 text-right text-sm font-semibold">Total</th>
              </tr>
            </thead>
            <tbody>
              {order.orderItem.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-slate-200 last:border-0 dark:border-slate-800"
                >
                  <td className="px-5 py-4 text-sm">Product #{item.productId}</td>
                  <td className="px-5 py-4 text-right text-sm">{formatPrice(item.price)}</td>
                  <td className="px-5 py-4 text-right text-sm">{item.quantity}</td>
                  <td className="px-5 py-4 text-right text-sm font-medium">
                    {formatPrice(item.price * item.quantity)}
                  </td>
                </tr>
              ))}
              {order.orderItem.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-5 py-12 text-center text-sm text-slate-500">
                    This order has no items.
                  </td>
                </tr>
              )}
            </tbody>
            <tfoot className="bg-slate-50 dark:bg-slate-800/50">
              <tr>
                <th colSpan={3} className="px-5 py-3 text-right text-sm font-medium">
                  Subtotal
                </th>
                <td className="px-5 py-3 text-right text-sm">{formatPrice(order.subTotal)}</td>
              </tr>
              <tr>
                <th colSpan={3} className="px-5 py-3 text-right text-sm font-semibold">
                  Total
                </th>
                <td className="px-5 py-3 text-right text-sm font-semibold">
                  {formatPrice(order.totalAmount)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>
    </div>
  );
}
