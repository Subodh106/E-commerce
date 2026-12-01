import { orderApi } from "@/feature/order/order.api";
import { cartKey } from "@/query-keys/cart.key";
import { orderKey } from "@/query-keys/order.key";
import type { OrderApiResponse, PlaceOrderInput } from "@/Types/order.types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export function usePlaceOrder() {
    const queryClient = useQueryClient();

    return useMutation<OrderApiResponse, Error, PlaceOrderInput>({
        mutationFn: orderApi.place,
        onSuccess: (response) => {
            void queryClient.invalidateQueries({ queryKey: cartKey.all });
            void queryClient.invalidateQueries({ queryKey: orderKey.all });
            toast.success(response.message);
        },
    });
}
