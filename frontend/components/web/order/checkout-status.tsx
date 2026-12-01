import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type CheckoutStatusProps = {
  message: string;
  actionLabel: string;
  actionHref?: string;
  isError?: boolean;
};

export function CheckoutLoading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-slate-950">
      <p className="text-sm text-slate-500">Loading selected items...</p>
    </main>
  );
}

export default function CheckoutStatus({
  message,
  actionLabel,
  actionHref = "/cart",
  isError = false,
}: CheckoutStatusProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-4 dark:bg-slate-950">
      <Card className="max-w-md text-center">
        <CardContent className="space-y-4 py-8">
          <p className={isError ? "text-red-600" : undefined}>{message}</p>
          <Link href={actionHref}>
            <Button>{actionLabel}</Button>
          </Link>
        </CardContent>
      </Card>
    </main>
  );
}
