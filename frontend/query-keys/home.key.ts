export const homeKey = {
    all: ["home"] as const,
    data: () => [...homeKey.all, "data"] as const,
};
