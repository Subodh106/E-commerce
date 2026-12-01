import { productApi } from "@/feature/product/product.api";
import { productKey } from "@/query-keys/product.key";
import { adminKey } from "@/query-keys/admin.key";
import { categoryKey } from "@/query-keys/categories.key";
import { homeKey } from "@/query-keys/home.key";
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
             void queryClient.invalidateQueries({ queryKey: adminKey.products() });
             void queryClient.invalidateQueries({ queryKey: adminKey.dashboard() });
             void queryClient.invalidateQueries({ queryKey: categoryKey.all });
             void queryClient.invalidateQueries({ queryKey: homeKey.all });
             toast.success(response.message);
        },
        onError:(error:Error)=>{
            toast.error(getBackendErrorMessage(error, "Failed to create product."));
        }
    });
}