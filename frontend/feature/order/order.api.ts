import { api } from "@/lib/api";
import type { OrderApiResponse, PlaceOrderInput } from "@/Types/order.types";

export const orderApi = {
    place: async (input: PlaceOrderInput): Promise<OrderApiResponse> => {
        const response = await api.post<OrderApiResponse>("/order", input);
        return response.data;
    },
};
