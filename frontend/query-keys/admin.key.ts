export const adminKey = {
  all: ["admin"] as const,
  dashboard: () => [...adminKey.all, "dashboard"] as const,
  orders: () => [...adminKey.all, "orders"] as const,
  products: () => [...adminKey.all, "products"] as const,
  users: () => [...adminKey.all, "users"] as const,
};
