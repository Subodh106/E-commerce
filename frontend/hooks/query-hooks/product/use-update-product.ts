import { productApi } from "@/feature/product/product.api";
import { productKey } from "@/query-keys/product.key";
import { adminKey } from "@/query-keys/admin.key";
import { categoryKey } from "@/query-keys/categories.key";
import { homeKey } from "@/query-keys/home.key";
import type { UpdateProductInput } from "@/Types/product.types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getBackendErrorMessage } from "@/lib/api-errors";

type UpdateProductVariables = {
  productId: number;
  input: UpdateProductInput;
};

export function useUpdateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ productId, input }: UpdateProductVariables) =>
      productApi.update(productId, input),
    onSuccess: (response, variables) => {
      void queryClient.invalidateQueries({ queryKey: productKey.lists() });
      void queryClient.invalidateQueries({ queryKey: productKey.detail(variables.productId) });
      void queryClient.invalidateQueries({ queryKey: adminKey.products() });
      void queryClient.invalidateQueries({ queryKey: adminKey.dashboard() });
      void queryClient.invalidateQueries({ queryKey: categoryKey.all });
      void queryClient.invalidateQueries({ queryKey: homeKey.all });
      toast.success(response.message);
    },
    onError: (error: Error) => {
      toast.error(getBackendErrorMessage(error, "Unable to update product."));
    },
  });
}
