import type { ApiResponse } from "./api.types";
import type { ProductType } from "./product.types";

export type HomeCategoryType = {
    id: number;
    category: string;
    productCount: number;
};

export type HomeDataType = {
    featuredProducts: ProductType[];
    categories: HomeCategoryType[];
};

export type HomeApiResponse = ApiResponse<HomeDataType>;
