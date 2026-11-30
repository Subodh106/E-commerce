import type { ApiResponse } from "./api.types";

export type LoginUser = {
    email: string;
    password: string;
};

export type logInUser = LoginUser;

export type SignUpUser = {
    email: string;
    username: string;
    password: string;
};

export type User = {
    id: number;
    name: string;
    email: string;
    role: "USER" | "ADMIN";
};

export type AuthResponse = ApiResponse<User>;
