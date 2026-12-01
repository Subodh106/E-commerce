import type { ApiResponse } from "./api.types";
import type { OrderType } from "./order.types";
import type { ProductType } from "./product.types";

export type AdminUserType = {
  id: number;
  username: string;
  email: string;
  role: "USER" | "ADMIN";
};

export type AdminDashboardType = {
  totalProducts: number;
  totalOrders: number;
  totalUsers: number;
  pendingOrders: number;
  lowStockProducts: number;
  totalRevenue: number;
};

export type AdminDashboardApiResponse = ApiResponse<AdminDashboardType>;
export type AdminOrderListApiResponse = ApiResponse<OrderType[]>;
export type AdminOrderStatusApiResponse = ApiResponse<OrderType>;
export type AdminProductListApiResponse = ApiResponse<ProductType[]>;
export type AdminUserListApiResponse = ApiResponse<AdminUserType[]>;
