import { adminApi } from "@/feature/admin/admin.api";
import { adminKey } from "@/query-keys/admin.key";
import { orderKey } from "@/query-keys/order.key";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export function useUpdateAdminOrderStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: adminApi.updateOrderStatus,
    onSuccess: (response) => {
      void queryClient.invalidateQueries({ queryKey: adminKey.orders() });
      void queryClient.invalidateQueries({ queryKey: adminKey.dashboard() });
      void queryClient.invalidateQueries({ queryKey: orderKey.all });
      toast.success(response.message);
    },
    onError: () => {
      toast.error("Unable to update order status. Please try again.");
    },
    
  });
}