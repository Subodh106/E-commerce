import type { ApiResponse } from "./api.types";
import type { CategorySummaryType } from "./category.type";

export type AddToCartInputType = {
    productId: number;
    quantity: number;
};

export type CartItemResponseType = {
    id: number;
    productId: number;
    productName: string;
    categorySummary: CategorySummaryType;
    price: number;
    imageUrl: string;
    quantity: number;
    cartId: number;
    subtotal: number;
    added_at: string;
};

export type CartResponseType = {
    id: number;
    user_id: number;
    cartItems: CartItemResponseType[];
    subTotal: number;
    create_at: string;
    updated_at: string;
};

export type CartItemType = CartItemResponseType;
export type CartType = CartResponseType;
export type CartApiResponse = ApiResponse<CartResponseType>;