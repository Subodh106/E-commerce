import { ProductType } from "./product.types"

export type CategoryType = {
    id:number ,
    categoryName:string,
    products : ProductType[]
}