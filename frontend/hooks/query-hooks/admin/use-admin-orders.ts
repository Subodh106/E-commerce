import { adminApi } from "@/feature/admin/admin.api";
import { adminKey } from "@/query-keys/admin.key";
import { useQuery } from "@tanstack/react-query";

export function useAdminOrders() {
  return useQuery({
    queryKey: adminKey.orders(),
    queryFn: adminApi.getOrders,
  });
}
