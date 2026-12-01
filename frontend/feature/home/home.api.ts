import type { HomeApiResponse, HomeDataType } from "@/Types/home.types";
import { api } from "@/lib/api";

export const homeApi = {
    getHomeData: async (): Promise<HomeDataType> => {
        const response = await api.get<HomeApiResponse>("/home");
        return response.data.data;
    },
};
