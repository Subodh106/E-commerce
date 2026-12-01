import { MapPin, Package } from "lucide-react";

import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { AddressType } from "@/Types/order.types";

type AddressField = keyof AddressType;
type AddressKind = "shipping" | "billing";

type CheckoutAddressesProps = {
  shipping: AddressType;
  billing: AddressType;
  sameBilling: boolean;
  onSameBillingChange: (same: boolean) => void;
  onAddressChange: (type: AddressKind, field: AddressField, value: string) => void;
};

function AddressFields({
  type,
  address,
  onAddressChange,
}: {
  type: AddressKind;
  address: AddressType;
  onAddressChange: CheckoutAddressesProps["onAddressChange"];
}) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <div className="space-y-2">
        <Label htmlFor={`${type}-fullName`}>Full name</Label>
        <Input
          id={`${type}-fullName`}
          placeholder="Your full name"
          autoComplete="name"
          value={address.fullName}
          onChange={(event) => onAddressChange(type, "fullName", event.target.value)}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor={`${type}-phoneNumber`}>Phone number</Label>
        <Input
          id={`${type}-phoneNumber`}
          type="tel"
          placeholder="+977 98XXXXXXXX"
          autoComplete="tel"
          value={address.phoneNumber}
          onChange={(event) => onAddressChange(type, "phoneNumber", event.target.value)}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor={`${type}-city`}>City</Label>
        <Input
          id={`${type}-city`}
          placeholder="e.g. Pokhara"
          autoComplete="address-level2"
          value={address.city}
          onChange={(event) => onAddressChange(type, "city", event.target.value)}
          required
        />
      </div>

      <div className="space-y-2 sm:col-span-2">
        <Label htmlFor={`${type}-street`}>Street address</Label>
        <Input
          id={`${type}-street`}
          placeholder="House number, street, area"
          autoComplete="street-address"
          value={address.street}
          onChange={(event) => onAddressChange(type, "street", event.target.value)}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor={`${type}-postalCode`}>Postal code</Label>
        <Input
          id={`${type}-postalCode`}
          autoComplete="postal-code"
          value={address.postalCode}
          onChange={(event) => onAddressChange(type, "postalCode", event.target.value)}
          required
        />
      </div>
    </div>
  );
}

export default function CheckoutAddresses({
  shipping,
  billing,
  sameBilling,
  onSameBillingChange,
  onAddressChange,
}: CheckoutAddressesProps) {
  return (
    <div className="space-y-6 lg:col-span-2">
      <Card className="border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-lg">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800">
              <MapPin className="h-4 w-4" />
            </span>
            Shipping address
          </CardTitle>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Where should we deliver your order?
          </p>
        </CardHeader>
        <CardContent>
          <AddressFields type="shipping" address={shipping} onAddressChange={onAddressChange} />
        </CardContent>
      </Card>

      <Card className="border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <CardHeader>
          <CardTitle className="flex items-center gap-3 text-lg">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800">
              <Package className="h-4 w-4" />
            </span>
            Billing address
          </CardTitle>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Your billing details for this purchase.
          </p>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="flex items-start gap-3">
            <Checkbox
              id="same-billing"
              checked={sameBilling}
              onCheckedChange={(checked) => onSameBillingChange(checked === true)}
            />
            <div className="space-y-1">
              <Label htmlFor="same-billing" className="cursor-pointer font-medium">
                Same as shipping address
              </Label>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Use your delivery details for billing.
              </p>
            </div>
          </div>
          {!sameBilling && (
            <AddressFields type="billing" address={billing} onAddressChange={onAddressChange} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
