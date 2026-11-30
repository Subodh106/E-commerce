export const orderKey = {
    all: ["order"] as const,
    lists: () => [...orderKey.all, "list"] as const,
    list: () => [...orderKey.lists()] as const,
    details: () => [...orderKey.all, "detail"] as const,
    detail: (orderId: number) => [...orderKey.details(), orderId] as const,
};