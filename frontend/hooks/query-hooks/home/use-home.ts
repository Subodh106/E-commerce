import { homeApi } from "@/feature/home/home.api";
import { homeKey } from "@/query-keys/home.key";
import { useQuery } from "@tanstack/react-query";

export function useHome() {
    return useQuery({
        queryKey: homeKey.data(),
        queryFn: homeApi.getHomeData,
    });
}
