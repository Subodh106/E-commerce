import { cartApi } from "@/feature/cart/cart.api";
import { cartKey } from "@/query-keys/cart.key";
import { useQuery } from "@tanstack/react-query";

export function useCart(){
    return useQuery({
        queryKey:cartKey.list(),
        queryFn: ()=>cartApi.getAll(),
    })
}