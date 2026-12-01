import { ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { CartItemType } from "@/Types/cart.types";

type CheckoutOrderSummaryProps = {
  items: CartItemType[];
  subtotal: number;
  error: string;
  isPending: boolean;
};

const formatPrice = (amount: number) =>
  new Intl.NumberFormat("en-NP", {
    style: "currency",
    currency: "NPR",
    maximumFractionDigits: 0,
  }).format(amount);

export default function CheckoutOrderSummary({
  items,
  subtotal,
  error,
  isPending,
}: CheckoutOrderSummaryProps) {
  return (
    <aside className="lg:sticky lg:top-6">
      <Card className="border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <CardHeader>
          <CardTitle className="text-lg">Order summary</CardTitle>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {items.length} product types in your order
          </p>
        </CardHeader>

        <CardContent className="space-y-5">
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.id} className="flex items-start justify-between gap-4">
                <div className="min-w-0 space-y-1">
                  <p className="truncate text-sm font-medium">{item.productName}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Qty: {item.quantity}
                  </p>
                </div>
                <p className="shrink-0 text-sm font-semibold">
                  {formatPrice(item.price * item.quantity)}
                </p>
              </div>
            ))}
          </div>

          <Separator />

          <div className="flex justify-between gap-4 text-sm">
            <span className="text-slate-500 dark:text-slate-400">Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>

          <Separator />

          <div className="flex items-center justify-between gap-4">
            <span className="font-semibold">Total</span>
            <span className="text-2xl font-bold tracking-tight">
              {formatPrice(subtotal)}
            </span>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300"
            >
              {error}
            </p>
          )}

          <Button
            type="submit"
            disabled={isPending || items.length === 0}
            className="h-12 w-full bg-slate-950 font-semibold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
          >
            {isPending ? "Placing order..." : "Place order"}
          </Button>

          <div className="flex items-start gap-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
            Your order will be confirmed after the server validates it.
          </div>
        </CardContent>
      </Card>
    </aside>
  );
}
