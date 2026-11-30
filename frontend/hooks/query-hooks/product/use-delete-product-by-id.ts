import { productApi } from "@/feature/product/product.api";
import { productKey } from "@/query-keys/product.key";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export function useDeleteProductById(){
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn:(productId:number)=>productApi.deleteById(productId),
        onSuccess:(response)=>{
            queryClient.invalidateQueries({
                queryKey:productKey.lists()
            }),
            toast.success(response.success);
            window.location.reload();
        },
        onError:(error:any)=>{
            toast.error(
                error instanceof Error ? error.message : "Failed to delete product By Id"
            );
        }
    })
}