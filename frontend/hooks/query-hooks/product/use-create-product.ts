import { productApi } from "@/feature/product/product.api";
import { productKey } from "@/query-keys/product.key";
import { productResponseType } from "@/Types/product.types";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

export function useCreateProduct(){
    const queryClient = useQueryClient();
    return useMutation<productResponseType,Error,FormData>({
        mutationFn:(createProductProp:FormData)=>productApi.create(createProductProp),
        onSuccess:(response)=>{
             queryClient.invalidateQueries({
                queryKey:productKey.lists(),
            }),
            toast.success(response.message)
            window.location.reload();
        },
        onError:async(error:any)=>{
            toast.error(
                error instanceof Error ? error.message:"Failed to create Product"
            );
        }
    });
}