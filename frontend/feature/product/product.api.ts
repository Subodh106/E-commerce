import { api } from "@/lib/api"
import type { ApiResponse } from "@/Types/api.types";
import type { ProductType, SearchProductParams, UpdateProductInput } from "@/Types/product.types";

export const productApi = {
    getAll : async(searchProductProp:SearchProductParams):Promise<ProductType[]>=>{
        const { selectedCategory, price, ...params } = searchProductProp;
        const response = await api.get<ApiResponse<ProductType[]>>("/products", {
            params: {
                ...params,
                category: selectedCategory,
                maxPrice: price,
            },
        });
        return response.data.data;
    },
    create : async(createProductProp:FormData):Promise<ApiResponse<ProductType>>=>{
        const response = await api.post<ApiResponse<ProductType>>("/products",createProductProp);
        return response.data;
    },
    getById : async(productId:number):Promise<ProductType>=>{
        const response = await api.get<ApiResponse<ProductType>>(`/products/${productId}`);
        return response.data.data;
    },
    deleteById : async(productId:number):Promise<ApiResponse<null>>=>{
        const response = await api.delete<ApiResponse<null>>(`/products/${productId}`);
        return response.data;
    },
    update: async(productId: number, input: UpdateProductInput): Promise<ApiResponse<ProductType>> => {
        const response = await api.patch<ApiResponse<ProductType>>(`/products/${productId}`, input);
        return response.data;
    }
}