export const authKey = {
    all: ["auth"] as const,
    currentUser: () => [...authKey.all, "current-user"] as const,
};
