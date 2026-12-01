import { api } from "@/lib/api";
import type {
  AdminDashboardApiResponse,
  AdminOrderListApiResponse,
  AdminOrderStatusApiResponse,
  AdminProductListApiResponse,
  AdminUserListApiResponse,
  AdminUserType,
} from "@/Types/admin.types";
import type { ApiResponse } from "@/Types/api.types";
import type { OrderStatus } from "@/Types/order.types";
import type { SignUpUser } from "@/Types/auth.types";

export const adminApi = {
  getDashboard: async (): Promise<AdminDashboardApiResponse> => {
    const response = await api.get<AdminDashboardApiResponse>("/admin/dashboard");
    return response.data;
  },
  getOrders: async (): Promise<AdminOrderListApiResponse> => {
    const response = await api.get<AdminOrderListApiResponse>("/admin/orders");
    return response.data;
  },
  getProducts: async (): Promise<AdminProductListApiResponse> => {
    const response = await api.get<AdminProductListApiResponse>("/admin/products");
    return response.data;
  },
  getUsers: async (): Promise<AdminUserListApiResponse> => {
    const response = await api.get<AdminUserListApiResponse>("/admin/users");
    return response.data;
  },
  createAdmin: async (input: SignUpUser): Promise<ApiResponse<AdminUserType>> => {
    const response = await api.post<ApiResponse<AdminUserType>>("/admin/users", input);
    return response.data;
  },
  updateOrderStatus: async ({
    orderId,
    status,
  }: {
    orderId: number;
    status: OrderStatus;
  }): Promise<AdminOrderStatusApiResponse> => {
    const response = await api.patch<AdminOrderStatusApiResponse>(
      `/admin/orders/${orderId}/status`,
      { status },
    );
    return response.data;
  },
};
