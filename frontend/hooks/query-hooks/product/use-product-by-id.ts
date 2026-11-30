import { productApi } from "@/feature/product/product.api";
import { productKey } from "@/query-keys/product.key";
import { useQuery } from "@tanstack/react-query";

export function useProductById(productId:number){
    return useQuery({
        queryKey:productKey.detail(productId),
        queryFn:()=>productApi.getById(productId),
        enabled:Number.isInteger(productId) && productId>0,
    })
}