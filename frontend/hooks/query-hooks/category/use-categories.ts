import { categoryApi } from "@/feature/category/category.api";
import { categoryKey } from "@/query-keys/categories.key";
import { useQuery } from "@tanstack/react-query";

export function useCategories() {
    return useQuery({
        queryKey: categoryKey.list(),
        queryFn: categoryApi.getAll,
    });
}
