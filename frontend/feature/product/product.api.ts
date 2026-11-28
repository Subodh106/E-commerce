import { api } from "@/lib/api"
import { ProductType } from "@/Types/home.types";
import { searchProductType } from "@/Types/product.types"

export const productApi = {
    getAll : async(searchProductProp:searchProductType):Promise<ProductType[]>=>{
        const response = await api.get("/products",{params:searchProductProp});
        return response.data.data;
    },
    create : async(createProductProp:FormData)=>{
        const response = await api.post("/products",createProductProp);
        return response.data.data;
    },
    getById : async(productId:number):Promise<ProductType>=>{
        const response = await api.get(`/products/${productId}`);
        return response.data.data;
    },
    delete : async(productId:number)=>{
        const response = await api.delete(`/products/${productId}`);
        return response.data.data;
    }
}