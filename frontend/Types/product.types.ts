import type { ApiResponse } from "./api.types";
import type { CategorySummaryType } from "./category.type";

export type SearchProductParams = {
    search?: string;
    selectedCategory?: string;
    price?: number;
    page?: number;
    direction?: string;
    sortBy?: string;
};

export type searchProductType = SearchProductParams;

export type ProductType = {
    id: number;
    productName: string;
    description: string;
    price: number;
    stock: number;
    category?: CategorySummaryType;
    imageUrl: string;
    publicId?: string;
    createdBy?: {
        id: number;
        username: string;
        role: "USER" | "ADMIN";
    };
    createdAt?: string;
    updatedAt?: string;
    rating?: number;
    reviews?: number;
};

export type CreateProductInput = {
    productName: string;
    description: string;
    price: number;
    stock: number;
    categoryId: number;
    image: File;
};

export type createProductType = CreateProductInput;

export type ProductApiResponse = ApiResponse<ProductType>;
export type productResponseType = ProductApiResponse;