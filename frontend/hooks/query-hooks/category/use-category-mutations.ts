import { categoryApi } from "@/feature/category/category.api";
import { getBackendErrorMessage } from "@/lib/api-errors";
import { categoryKey } from "@/query-keys/categories.key";
import { homeKey } from "@/query-keys/home.key";
import type { ApiResponse } from "@/Types/api.types";
import type { CategoryType, CreateCategoryInput } from "@/Types/category.type";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export function useCreateCategory() {
    const queryClient = useQueryClient();

    return useMutation<ApiResponse<CategoryType>, Error, CreateCategoryInput>({
        mutationFn: categoryApi.create,
        onSuccess: (response) => {
            void queryClient.invalidateQueries({ queryKey: categoryKey.all });
            void queryClient.invalidateQueries({ queryKey: homeKey.all });
            toast.success(response.message);
        },
        onError: (error) => toast.error(getBackendErrorMessage(error, "Unable to create category.")),
    });
}

export function useDeleteCategory() {
    const queryClient = useQueryClient();

    return useMutation<ApiResponse<null>, Error, number>({
        mutationFn: categoryApi.delete,
        onSuccess: (response) => {
            void queryClient.invalidateQueries({ queryKey: categoryKey.all });
            void queryClient.invalidateQueries({ queryKey: homeKey.all });
            toast.success(response.message);
        },
        onError: (error) => toast.error(getBackendErrorMessage(error, "Unable to delete category.")),
    });
}
