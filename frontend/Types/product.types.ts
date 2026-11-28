import { CategoryType } from "./category.type"

export type searchProductType = {
    search? :string,
    selectedCategory?:string,
    price?:number,
    page?:number,
    direction?:string,
    sortBy?:string
}

export type createProductType = {
    
}

export type ProductType = {
    id : number,
    productName : string ,
    description? : string ,
    category? : CategoryType ,
    stock : number,
    imageUrl : string ,
    rating : number ,
    price : number,
    reviews : number,
    created_by?:string,
}

export type productResponseType = {
    message:string,
    product:ProductType
}