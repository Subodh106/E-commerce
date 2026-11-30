export type { CategoryType, CategorySummaryType } from "./category.type";
export type { ProductType } from "./product.types";

export type FeaturedProductType = {
    id: number;
    name: string;
    image: string;
    rating: number;
    price: number;
    reviews: number;
    description?: string;
    stock?: number;
};