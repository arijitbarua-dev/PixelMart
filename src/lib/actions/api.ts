import { authClient } from "@/lib/auth-client";

const API_BASE_URL = (
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

async function getAuthHeaders(): Promise<Record<string, string>> {
    const sessionRes = await authClient.getSession();
    const token = (sessionRes?.data?.session as { token?: string } | undefined)?.token;
    const headers: Record<string, string> = {
        "Content-Type": "application/json",
    };
    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }
    return headers;
}

export async function apiFetch<T>(
    path: string,
    options: RequestInit = {}
): Promise<T> {
    const authHeaders = await getAuthHeaders();
    const res = await fetch(`${API_BASE_URL}${path}`, {
        ...options,
        headers: {
            ...authHeaders,
            ...(options.headers || {}),
        },
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
        throw new Error(data?.message || `Request failed (${res.status})`);
    }
    return data as T;
}

