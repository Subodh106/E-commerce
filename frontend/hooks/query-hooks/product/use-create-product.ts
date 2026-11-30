import { productApi } from "@/feature/product/product.api";
import { productKey } from "@/query-keys/product.key";
import type { ProductApiResponse } from "@/Types/product.types";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { getBackendErrorMessage } from "@/lib/api-errors";

export function useCreateProduct(){
    const queryClient = useQueryClient();
    return useMutation<ProductApiResponse,Error,FormData>({
        mutationFn:(createProductProp:FormData)=>productApi.create(createProductProp),
        onSuccess:(response)=>{
             queryClient.invalidateQueries({
                queryKey:productKey.lists(),
            });
            toast.success(response.message);
        },
        onError:(error:Error)=>{
            toast.error(getBackendErrorMessage(error, "Failed to create product."));
        }
    });
}