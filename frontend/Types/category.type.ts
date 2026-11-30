import type { ApiResponse } from "./api.types";
import type { ProductType } from "./product.types";

export type CategorySummaryType = {
    id: number;
    name: string;
};

export type CategoryType = {
    id: number;
    category: string;
    products?: ProductType[];
};

export type CreateCategoryInput = {
    category: string;
};

export type CategoryListApiResponse = ApiResponse<CategoryType[]>;