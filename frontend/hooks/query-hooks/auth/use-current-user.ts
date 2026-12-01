import { authApi } from "@/feature/auth/auth.api";
import { authKey } from "@/query-keys/auth.key";
import { useQuery } from "@tanstack/react-query";

export function useCurrentUser(enabled = true) {
    return useQuery({
        queryKey: authKey.currentUser(),
        queryFn: authApi.getCurrentUser,
        enabled,
        retry: false,
        staleTime: 60_000,
    });
}
