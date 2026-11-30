import { productApi } from "@/feature/product/product.api";
import { productKey } from "@/query-keys/product.key";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

// This is for delete all product
export function useDeleteProduct(){
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn:productApi.delete, // for deleting all the data;
        onSuccess:(response)=>{
            queryClient.invalidateQueries({
                queryKey:productKey.lists(),
            }),
            toast.success(response.message), // toast for success
            window.location.reload();// for reloading the page;
        },
        onError:(error:any)=>{
            toast.error(
                error instanceof Error?error.message:"Failed to delete product"
            );
        }
    })
}