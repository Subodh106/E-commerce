import { api } from "@/lib/api"
import type { ApiResponse } from "@/Types/api.types";
import type { AddToCartInputType, CartApiResponse } from "@/Types/cart.types";

export const cartApi = {
    getAll : async(): Promise<CartApiResponse>=>{
        const response = await api.get<CartApiResponse>("/cart");
        return response.data;
    },
    create : async(AddToCartInputProp:AddToCartInputType): Promise<CartApiResponse>=>{
        const response = await api.post<CartApiResponse>("/cart",AddToCartInputProp);
        return response.data;
    },
    removeItem : async(productId:number):Promise<ApiResponse<null>>=>{
        const response = await api.delete<ApiResponse<null>>(`/cart/${productId}`);
        return response.data;
    },
    clear : async():Promise<ApiResponse<null>>=>{
        const response = await api.delete<ApiResponse<null>>("/cart");
        return response.data;
    },
    increase : async(cartItemId:number):Promise<ApiResponse<null>>=>{
        const response = await api.patch<ApiResponse<null>>(`/cart/${cartItemId}/increase`);
        return response.data;
    },
    decrease : async(cartItemId:number):Promise<ApiResponse<null>>=>{
        const response = await api.patch<ApiResponse<null>>(`/cart/${cartItemId}/decrease`);
        return response.data;
    }
}