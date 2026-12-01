import { cartApi } from "@/feature/cart/cart.api";
import { getBackendErrorMessage } from "@/lib/api-errors";
import { cartKey } from "@/query-keys/cart.key";
import type { AddToCartInputType, CartApiResponse, CartResponseType } from "@/Types/cart.types";
import { QueryClient, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export function useCreateCart(){
    const queryClient = useQueryClient();
    return useMutation<CartApiResponse, Error, AddToCartInputType>({
        mutationFn:(createCartPorp : AddToCartInputType)=> cartApi.create(createCartPorp),
        onSuccess:(response:CartApiResponse)=>{
            queryClient.invalidateQueries({
                queryKey:cartKey.lists()
            })
            toast.success(response.message);
            window.location.reload();
        },
        onError:(error:Error)=>{
            toast.error(getBackendErrorMessage(error,"Faild to add to cart"));
        }
    })
}