export const categoryKey = {
    all: ["category"] as const,
    lists: () => [...categoryKey.all, "list"] as const,
    list: () => [...categoryKey.lists()] as const,
    details: () => [...categoryKey.all, "detail"] as const,
    detail: (categoryId: number) => [...categoryKey.details(), categoryId] as const,
};