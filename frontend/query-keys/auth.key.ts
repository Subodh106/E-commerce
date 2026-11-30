export const authKey = {
    all: ["auth"] as const,
    users: () => [...authKey.all, "user"] as const,
    user: (userId: number) => [...authKey.users(), userId] as const,
    currentUser: () => [...authKey.all, "current-user"] as const,
};
