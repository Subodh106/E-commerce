
"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { useCart } from "@/hooks/query-hooks/cart/use-cart";
import { usePlaceOrder } from "@/hooks/query-hooks/order/use-place-order";
import type { AddressType, OrderType, PlaceOrderInput } from "@/Types/order.types";
import { getBackendErrorMessage } from "@/lib/api-errors";
import CheckoutAddresses from "@/components/web/order/checkout-addresses";
import CheckoutOrderSummary from "@/components/web/order/checkout-order-summary";
import CheckoutStatus, { CheckoutLoading } from "@/components/web/order/checkout-status";
import OrderConfirmation from "@/components/web/order/order-confirmation";

const emptyAddress: AddressType = {
  fullName: "",
  phoneNumber: "",
  city: "",
  street: "",
  postalCode: "",
};

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading checkout...</div>}>
      <CheckoutContent />
    </Suspense>
  );
}

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: cartResponse, isLoading: isCartLoading, isError: isCartError } = useCart();

  const [shipping, setShipping] = useState<AddressType>({ ...emptyAddress });
  const [billing, setBilling] = useState<AddressType>({ ...emptyAddress });
  const [sameBilling, setSameBilling] = useState(true);
  const [error, setError] = useState("");
  const [placedOrder, setPlacedOrder] = useState<OrderType | null>(null);
  const placeOrder = usePlaceOrder();

  const selectedCartItemIds = [...new Set(
    (searchParams.get("items") ?? "")
      .split(",")
      .map(Number)
      .filter((id) => Number.isSafeInteger(id) && id > 0)
  )];
  const cartItems = cartResponse?.data.cartItems.filter((item) =>
    selectedCartItemIds.includes(item.id)
  ) ?? [];
  const hasInvalidSelection =
    selectedCartItemIds.length === 0 || cartItems.length !== selectedCartItemIds.length;
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const updateAddress = (
    type: "shipping" | "billing",
    field: keyof AddressType,
    value: string
  ) => {
    if (type === "shipping") {
      setShipping((prev) => ({ ...prev, [field]: value }));
    } else {
      setBilling((prev) => ({ ...prev, [field]: value }));
    }
  };

  const handlePlaceOrder = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (hasInvalidSelection) {
      setError("Select cart items before placing your order.");
      return;
    }

    const payload: PlaceOrderInput = {
      cartItemId: selectedCartItemIds,
      shippingAddress: shipping,
      billingAddress: sameBilling ? { ...shipping } : billing,
      sameBillingAsShipping: sameBilling,
    };

    try {
      const response = await placeOrder.mutateAsync(payload);
      setPlacedOrder(response.data);
    } catch (err: unknown) {
      setError(getBackendErrorMessage(err, "Unable to place your order. Please try again."));
    }
  };

  if (isCartLoading) {
    return <CheckoutLoading />;
  }

  if (isCartError) {
    return (
      <CheckoutStatus
        message="Unable to load your cart."
        actionLabel="Return to cart"
        isError
      />
    );
  }

  if (placedOrder) {
    return <OrderConfirmation order={placedOrder} />;
  }

  if (hasInvalidSelection) {
    return (
      <CheckoutStatus
        message="Please select at least one cart item before checkout."
        actionLabel="Select cart items"
      />
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <button
          type="button"
          onClick={() => router.back()}
          className="mb-6 inline-flex items-center gap-2 text-sm text-slate-600 transition hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <div className="mb-8 space-y-2">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
            Your order, your way
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Checkout
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 sm:text-base">
            Confirm the delivery details for your selected items.
          </p>
        </div>

        <form onSubmit={handlePlaceOrder}>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
            <CheckoutAddresses
              shipping={shipping}
              billing={billing}
              sameBilling={sameBilling}
              onSameBillingChange={setSameBilling}
              onAddressChange={updateAddress}
            />
            <CheckoutOrderSummary
              items={cartItems}
              subtotal={subtotal}
              error={error}
              isPending={placeOrder.isPending}
            />
          </div>
        </form>
      </div>
    </main>
  );
}
