import { productApi } from "@/feature/product/product.api";
import { productKey } from "@/query-keys/product.key";
import type { SearchProductParams } from "@/Types/product.types";
import {useQuery } from "@tanstack/react-query";


export function useProducts(searchProductProp:SearchProductParams = {}){
    return useQuery({
        queryKey:productKey.list(searchProductProp),
        queryFn:()=>productApi.getAll(searchProductProp),
    });
}
