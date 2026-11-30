import axios from "axios";
import type {
    BackendErrorResponse,
    BackendExceptionResponse,
    BackendValidationErrors,
    SpringBootErrorResponse,
} from "@/Types/api.types";

type UnknownRecord = Record<string, unknown>;

function isRecord(value: unknown): value is UnknownRecord {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isBackendExceptionResponse(
    value: unknown,
    status: number,
): value is BackendExceptionResponse {
    return (
        isRecord(value) &&
        typeof value.timestamp === "string" &&
        value.statusCode === status &&
        typeof value.error === "string" &&
        typeof value.message === "string" &&
        typeof value.path === "string"
    );
}

function isSpringBootErrorResponse(
    value: unknown,
    status: number,
): value is SpringBootErrorResponse {
    return (
        isRecord(value) &&
        typeof value.timestamp === "string" &&
        value.status === status &&
        typeof value.error === "string" &&
        typeof value.message === "string" &&
        (value.path === undefined || typeof value.path === "string")
    );
}

function isBackendValidationErrors(value: unknown): value is BackendValidationErrors {
    if (!isRecord(value)) {
        return false;
    }

    const entries = Object.entries(value);
    return (
        entries.length > 0 &&
        entries.every(
            ([field, message]) =>
                !["timestamp", "status", "statusCode", "error", "message", "path"].includes(field) &&
                field.trim().length > 0 &&
                typeof message === "string" &&
                message.trim().length > 0,
        )
    );
}

function getBackendErrorResponse(error: unknown): BackendErrorResponse | undefined {
    if (!axios.isAxiosError<unknown>(error) || !error.response) {
        return undefined;
    }

    const { data, status } = error.response;
    if (isBackendExceptionResponse(data, status) || isSpringBootErrorResponse(data, status)) {
        return data;
    }

    if (status === 400 && isBackendValidationErrors(data)) {
        return data;
    }

    return undefined;
}

export function getBackendValidationErrors(error: unknown): BackendValidationErrors | undefined {
    const response = getBackendErrorResponse(error);
    return response && isBackendValidationErrors(response) ? response : undefined;
}

export function getBackendErrorMessage(error: unknown, fallback: string): string {
    const response = getBackendErrorResponse(error);
    if (!response) {
        return fallback;
    }

    if (isBackendValidationErrors(response)) {
        return Object.values(response).join(" ");
    }

    return response.message.trim() || fallback;
}
