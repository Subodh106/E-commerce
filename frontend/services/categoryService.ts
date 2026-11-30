import { api } from "@/lib/api";
import type { CreateCategoryInput } from "@/Types/category.type";

export type categoryType = CreateCategoryInput;

export const create_Category = (category:CreateCategoryInput)=>{
    return api.post("/category",category);
}

export const getAllCateogry = ()=>{
    return api.get("/category");
}

export const delete_Category = (categoryId:number)=>{
    return api.delete(`/category/${categoryId}`)
}