import { adminApi } from "@/feature/admin/admin.api";
import { adminKey } from "@/query-keys/admin.key";
import { useQuery } from "@tanstack/react-query";

export function useAdminUsers() {
  return useQuery({
    queryKey: adminKey.users(),
    queryFn: adminApi.getUsers,
  });
}
