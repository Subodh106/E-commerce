import { api } from "@/lib/api";
import type { ApiResponse } from "@/Types/api.types";
import type { CategoryType, CreateCategoryInput } from "@/Types/category.type";

export const categoryApi = {
    getAll: async (): Promise<CategoryType[]> => {
        const response = await api.get<ApiResponse<CategoryType[]>>("/category");
        return response.data.data;
    },
    create: async (category: CreateCategoryInput): Promise<ApiResponse<CategoryType>> => {
        const response = await api.post<ApiResponse<CategoryType>>("/category", category);
        return response.data;
    },
    delete: async (categoryId: number): Promise<ApiResponse<null>> => {
        const response = await api.delete<ApiResponse<null>>(`/category/${categoryId}`);
        return response.data;
    },
};
