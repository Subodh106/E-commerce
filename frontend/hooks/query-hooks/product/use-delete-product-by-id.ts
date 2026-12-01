import { productApi } from "@/feature/product/product.api";
import { productKey } from "@/query-keys/product.key";
import { adminKey } from "@/query-keys/admin.key";
import { categoryKey } from "@/query-keys/categories.key";
import { homeKey } from "@/query-keys/home.key";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getBackendErrorMessage } from "@/lib/api-errors";
import type { ApiResponse } from "@/Types/api.types";

export function useDeleteProductById(){
    const queryClient = useQueryClient();
    return useMutation<ApiResponse<null>, Error, number>({
        mutationFn:(productId:number)=>productApi.deleteById(productId),
        onSuccess:(response)=>{
            queryClient.invalidateQueries({
                queryKey:productKey.lists()
            });
            void queryClient.invalidateQueries({ queryKey: adminKey.products() });
            void queryClient.invalidateQueries({ queryKey: adminKey.dashboard() });
            void queryClient.invalidateQueries({ queryKey: categoryKey.all });
            void queryClient.invalidateQueries({ queryKey: homeKey.all });
            toast.success(response.message);
        },
        onError:(error:Error)=>{
            toast.error(getBackendErrorMessage(error, "Failed to delete product."));
        }
    })
}