import { cartApi } from "@/feature/cart/cart.api";
import { getBackendErrorMessage } from "@/lib/api-errors";
import { cartKey } from "@/query-keys/cart.key";
import type { AddToCartInputType, CartApiResponse } from "@/Types/cart.types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export function useCreateCart(){
    const queryClient = useQueryClient();
    return useMutation<CartApiResponse, Error, AddToCartInputType>({
        mutationFn:(createCartInput: AddToCartInputType)=> cartApi.create(createCartInput),
        onSuccess:(response)=>{
            void queryClient.invalidateQueries({queryKey:cartKey.list()});
            toast.success(response.message);
        },
        onError:(error:Error)=>{
            toast.error(getBackendErrorMessage(error, "Failed to add item to cart."));
        }
    })
}