import { adminApi } from "@/feature/admin/admin.api";
import { adminKey } from "@/query-keys/admin.key";
import { useQuery } from "@tanstack/react-query";

export function useAdminDashboard() {
  return useQuery({
    queryKey: adminKey.dashboard(),
    queryFn: adminApi.getDashboard,
  });
}
