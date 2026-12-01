import type { ApiResponse } from "@/Types/api.types";
import type { AuthResponse, LoginUser, SignUpUser, User } from "@/Types/auth.types";
import { api } from "@/lib/api";

export const authApi = {
    login: async (credentials: LoginUser): Promise<AuthResponse> => {
        const response = await api.post<AuthResponse>("/auth/user/login", credentials);
        return response.data;
    },
    adminLogin: async (credentials: LoginUser): Promise<AuthResponse> => {
        const response = await api.post<AuthResponse>("/auth/admin/login", credentials);
        return response.data;
    },
    register: async (credentials: SignUpUser): Promise<AuthResponse> => {
        const response = await api.post<AuthResponse>("/auth/user/register", credentials);
        return response.data;
    },
    getCurrentUser: async (): Promise<User> => {
        const response = await api.get<ApiResponse<User>>("/me");
        return response.data.data;
    },
    logout: async (): Promise<ApiResponse<null>> => {
        const response = await api.post<ApiResponse<null>>("/auth/user/logout");
        return response.data;
    },
};
