import { searchProductType } from "@/Types/product.types";

export const productKey = {
    all:["product"] as const,  // root for the caching key
    lists:()=>[...productKey.all,"list"] as const, // key for all product list 
    list:(searchProductProp:searchProductType)=>[...productKey.lists(),searchProductProp] as const, // key for product with pagination and other parameterized value of product
    details : ()=>[...productKey.all,"detail"] as const, // key for getting product detail of products
    detail : (productId:number)=>[...productKey.details(),productId] as const // key for getting  product detail of one product by id;
}