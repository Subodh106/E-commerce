import type { ApiResponse } from "./api.types";
import type { CategorySummaryType } from "./category.type";

export type AddressType = {
    fullName: string;
    phoneNumber: string;
    city: string;
    street: string;
    postalCode: string;
};

export type PlaceOrderInput = {
    cartItemId: number[];
    billingAddress: AddressType;
    shippingAddress: AddressType;
    sameBillingAsShipping: boolean;
};

export type OrderStatus =
    | "Pending"
    | "Processing"
    | "Shipped"
    | "Delivered"
    | "Cancelled"
    | "Refunded";

export type PaymentType = "Card" | "Cash" | "Online";

export type OrderItemType = {
    id: number;
    orderId: number;
    productId: number;
    quantity: number;
    price: number;
    category?: CategorySummaryType;
    createdAt: string;
    updateAt: string;
};

export type OrderType = {
    id: number;
    customerId: number;
    orderDate: string;
    orderStatus: OrderStatus;
    subTotal: number;
    totalAmount: number;
    paymentType: PaymentType;
    orderItem: OrderItemType[];
    trackingNumber: string;
    updatedAt: string;
};

export type OrderApiResponse = ApiResponse<OrderType>;
export type OrderListApiResponse = ApiResponse<OrderType[]>;
