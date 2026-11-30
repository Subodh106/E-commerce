export type ApiResponse<T> = {
    message: string;
    data: T;
};

export type BackendExceptionResponse = {
    timestamp: string;
    statusCode: number;
    error: string;
    message: string;
    path: string;
};

export type BackendValidationErrors = Record<string, string>;

export type SpringBootErrorResponse = {
    timestamp: string;
    status: number;
    error: string;
    message: string;
    path?: string;
};

export type BackendErrorResponse =
    | BackendExceptionResponse
    | BackendValidationErrors
    | SpringBootErrorResponse;
