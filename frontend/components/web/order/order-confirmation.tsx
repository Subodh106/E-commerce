import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { OrderType } from "@/Types/order.types";

type OrderConfirmationProps = {
  order: OrderType;
};

export default function OrderConfirmation({ order }: OrderConfirmationProps) {
  return (
    <main className="min-h-screen bg-slate-50 p-4 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto max-w-7xl py-8">
        <Card className="mx-auto max-w-lg text-center">
          <CardContent className="space-y-5 py-10">
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
            <div>
              <h1 className="text-2xl font-bold">Order placed successfully</h1>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Your order #{order.id} contains only the items you selected.
              </p>
              <p className="mt-3 text-sm font-medium">
                Tracking number: <span className="font-mono">{order.trackingNumber}</span>
              </p>
            </div>
            <div className="flex justify-center gap-3">
              <Link href="/cart">
                <Button>Return to cart</Button>
              </Link>
              <Link href="/products">
                <Button variant="outline">Continue shopping</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
