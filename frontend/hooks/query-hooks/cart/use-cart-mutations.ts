import { cartApi } from "@/feature/cart/cart.api";
import { getBackendErrorMessage } from "@/lib/api-errors";
import { cartKey } from "@/query-keys/cart.key";
import type { ApiResponse } from "@/Types/api.types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

type CartMutationInput =
    | { operation: "remove"; productId: number }
    | { operation: "clear" }
    | { operation: "increase" | "decrease"; cartItemId: number };

export function useCartMutations() {
    const queryClient = useQueryClient();

    const mutation = useMutation<ApiResponse<null>, Error, CartMutationInput>({
        mutationFn: (input) => {
            switch (input.operation) {
                case "remove":
                    return cartApi.removeItem(input.productId);
                case "clear":
                    return cartApi.clear();
                case "increase":
                    return cartApi.increase(input.cartItemId);
                case "decrease":
                    return cartApi.decrease(input.cartItemId);
            }
        },
        onSuccess: (response) => {
            void queryClient.invalidateQueries({ queryKey: cartKey.all });
            toast.success(response.message);
        },
        onError: (error: Error) => toast.error(getBackendErrorMessage(error, "Unable to update your cart.")),
    });

    return {
        removeItem: (productId: number) => mutation.mutate({ operation: "remove", productId }),
        clearCart: () => mutation.mutate({ operation: "clear" }),
        increaseQuantity: (cartItemId: number) => mutation.mutate({ operation: "increase", cartItemId }),
        decreaseQuantity: (cartItemId: number) => mutation.mutate({ operation: "decrease", cartItemId }),
        isPending: mutation.isPending,
    };
}
