import { authApi } from "@/feature/auth/auth.api";
import { adminApi } from "@/feature/admin/admin.api";
import { adminKey } from "@/query-keys/admin.key";
import { authKey } from "@/query-keys/auth.key";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { LoginUser } from "@/Types/auth.types";

type LoginInput = {
    credentials: LoginUser;
    audience: "user" | "admin";
};

export function useLogin() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ credentials, audience }: LoginInput) =>
            audience === "admin"
                ? authApi.adminLogin(credentials)
                : authApi.login(credentials),
        onSuccess: (response) => {
            queryClient.clear();
            queryClient.setQueryData(authKey.currentUser(), response.data);
        },
    });
}

export function useRegister() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: authApi.register,
        onSuccess: (response) => {
            queryClient.clear();
            queryClient.setQueryData(authKey.currentUser(), response.data);
        },
    });
}

export function useRegisterAdmin() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: adminApi.createAdmin,
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: adminKey.users() });
        },
    });
}

export function useLogout() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: authApi.logout,
        onSuccess: (response) => {
            queryClient.clear();
            return response;
        },
    });
}
