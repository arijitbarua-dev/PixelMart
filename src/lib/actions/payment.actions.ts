import { apiFetch } from "./api";

const API_BASE_URL = (
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

export interface CheckoutOrderItem {
    productId: string;
    title: string;
    sellerId: string;
    sellerName: string;
    fileType?: string;
    fileSize?: string;
    thumbnailUrl?: string;
    regularPrice: number;
    price: number;
    commission: number;
    sellerEarnings: number;
    quantity: number;
}

export interface OrderSummary {
    _id: string;
    orderCode: string;
    buyerEmail: string;
    items: CheckoutOrderItem[];
    subtotal: number;
    discount: number;
    totalAmount: number;
    paymentStatus: string;
    status: string;
    transactionId?: string;
    gateway?: string;
    validatedAt?: string;
    createdAt: string;
}

export function createStripeCheckoutAction(
    items: { productId: string; quantity?: number }[]
) {
    return apiFetch<{
        url: string;
        sessionId: string;
        orderId: string;
        orderCode: string;
    }>("/payments/checkout", {
        method: "POST",
        body: JSON.stringify({ items }),
    });
}

export function verifyStripePaymentAction(sessionId: string, orderId: string) {
    return apiFetch<{
        verified: boolean;
        order: OrderSummary;
    }>("/payments/verify-stripe", {
        method: "POST",
        body: JSON.stringify({ sessionId, orderId }),
    });
}

export function getPaymentOrderSummaryAction(orderId: string) {
    return apiFetch<OrderSummary>(`/payments/order/${orderId}`);
}

export async function triggerPrivateDownloadAction(productId: string) {
    const res = await apiFetch<{ downloadUrl: string }>(
        `/payments/download/${productId}`
    );
    window.open(`${API_BASE_URL}${res.downloadUrl}`, "_blank", "noopener,noreferrer");
}

