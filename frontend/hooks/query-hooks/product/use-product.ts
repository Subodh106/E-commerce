import { productApi } from "@/feature/product/product.api";
import { productKey } from "@/query-keys/product.key";
import { ProductType } from "@/Types/home.types";
import { searchProductType } from "@/Types/product.types";
import { QueryClient, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { create } from "domain";
import { toast } from "sonner";

export function useProducts(searchProductProp:searchProductType){
    return useQuery({
        queryKey:productKey.list(searchProductProp),
        queryFn:()=>productApi.getAll(searchProductProp)
    });
}

