import { adminApi } from "@/feature/admin/admin.api";
import { adminKey } from "@/query-keys/admin.key";
import { useQuery } from "@tanstack/react-query";

export function useAdminProducts() {
  return useQuery({
    queryKey: adminKey.products(),
    queryFn: adminApi.getProducts,
  });
}
