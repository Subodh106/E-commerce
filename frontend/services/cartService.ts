import { api } from "@/lib/api"
import type { AddToCartInputType } from "@/Types/cart.types";

export const AddToCart = (addToCartItems:AddToCartInputType)=>{
    console.log("cart deatils",addToCartItems)
    return api.post("/cart",addToCartItems)
}
  
export const fetchCart = ()=>{
    return api.get("/cart");
}

export const removeItemFromCart =(id:number)=>{
    return api.delete(`/cart/${id}`);
}

export const clearAllItemFromCart = ()=>{
    return api.delete(`/cart`);
}

export const increase = (cartItemId : number)=>{
    return api.patch(`/cart/${cartItemId}/increase`)
}

export const decrease = (cartItemId : number) =>{
    return api.patch(`/cart/${cartItemId}/decrease`);
}