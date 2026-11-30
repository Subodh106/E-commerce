export const cartKey = {
    all: ["cart"] as const,
    lists: () => [...cartKey.all, "list"] as const,
    list: () => [...cartKey.lists()] as const,
    details: () => [...cartKey.all, "detail"] as const,
    detail: (cartItemId: number) => [...cartKey.details(), cartItemId] as const,
};
