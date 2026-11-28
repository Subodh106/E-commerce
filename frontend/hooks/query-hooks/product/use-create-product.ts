import { productApi } from "@/feature/product/product.api";
import { productKey } from "@/query-keys/product.key";
import { ProductType } from "@/Types/home.types";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

export function useCreateProduct(createProductProp:FormData){
    const queryClient = useQueryClient();
    return useMutation<ProductType,Error,FormData>({
        mutationFn:()=>productApi.create(createProductProp),
        onSuccess:async()=>{
            await queryClient.invalidateQueries({
                queryKey:productKey.lists(),
            })
        },
        onError:async(error:any)=>{
            toast.error(
                error instanceof Error ? error.message:"Failed to create Product"
            );
        }
    });
}