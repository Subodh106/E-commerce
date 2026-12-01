import type { ApiResponse } from "./api.types";
import type { CategorySummaryType } from "./category.type";

export type SearchProductParams = {
    search?: string;
    selectedCategory?: string;
    price?: number;
    page?: number;
    size?: number;
    direction?: string;
    sortBy?: string;
};

export type ProductType = {
    id: number;
    productName: string;
    description: string;
    price: number;
    stock: number;
    category?: CategorySummaryType;
    imageUrl: string;
};

export type CreateProductInput = {
    productName: string;
    description: string;
    price: number;
    stock: number;
    categoryId: number;
    image: File;
};

export type UpdateProductInput = Omit<CreateProductInput, "image">;

export type ProductApiResponse = ApiResponse<ProductType>;