import { apiFetch } from "./api";

export interface BuyerOrderItem {
    _id: string;
    orderCode?: string;
    buyerId: string;
    items?: {
        productId: string;
        title: string;
        sellerId?: string;
        sellerName?: string;
        fileType?: string;
        fileSize?: string;
        thumbnailUrl?: string;
        price: number;
        quantity?: number;
    }[];
    subtotal?: number;
    discount?: number;
    totalAmount: number;
    paymentStatus: "paid" | "failed" | "pending";
    status: string;
    transactionId?: string;
    gateway?: string;
    paymentMethod?: string;
    validatedAt?: string;
    createdAt: string;
}

export interface BuyerOverviewData {
    totalPurchases: number;
    totalSpent: number;
    downloadableProducts: number;
    reviewsWritten: number;
    waitingForReviewCount: number;
    recentPurchases: BuyerOrderItem[];
    recentDownloads: {
        productId: string;
        title: string;
        fileType: string;
        fileSize: string;
        boughtAt: string;
    }[];
    waitingForReview: {
        productId: string;
        title: string;
        fileType: string;
        fileSize: string;
        boughtAt: string;
    }[];
}

export interface BuyerReviewItem {
    _id: string;
    productId: string;
    productTitle?: string;
    rating: number;
    comment: string;
    createdAt: string;
}

export interface BuyerPendingReview {
    productId: string;
    title: string;
    sellerId?: string;
    boughtAt: string;
}

export interface BuyerProfileData {
    _id: string;
    name: string;
    email: string;
    image?: string;
    role: string;
    phone?: string;
    bio?: string;
    blocked?: boolean;
    createdAt?: string;
}

export function getBuyerOverviewAction() {
    return apiFetch<BuyerOverviewData>("/buyer/overview");
}

export function getBuyerPurchasesAction(params: {
    search?: string;
    paymentStatus?: string;
    page?: number;
}) {
    const query = new URLSearchParams();
    if (params.page) query.set("page", String(params.page));
    if (params.search?.trim()) query.set("search", params.search.trim());
    if (params.paymentStatus && params.paymentStatus !== "All") {
        query.set("paymentStatus", params.paymentStatus);
    }
    return apiFetch<{ items: BuyerOrderItem[]; total: number; page: number }>(
        `/buyer/purchases?${query.toString()}`
    );
}

export function getBuyerPurchaseByIdAction(id: string) {
    return apiFetch<BuyerOrderItem>(`/buyer/purchases/${id}`);
}

export function getBuyerReviewsAction() {
    return apiFetch<{
        reviews: BuyerReviewItem[];
        pendingReviews: BuyerPendingReview[];
    }>("/buyer/reviews");
}

export function createBuyerReviewAction(payload: {
    productId: string;
    productTitle: string;
    sellerId?: string;
    rating: number;
    comment: string;
}) {
    return apiFetch<{ success: boolean; insertedId: string }>("/buyer/reviews", {
        method: "POST",
        body: JSON.stringify(payload),
    });
}

export function updateBuyerReviewAction(
    id: string,
    payload: { rating?: number; comment?: string }
) {
    return apiFetch<{ success: boolean }>(`/buyer/reviews/${id}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
    });
}

export function deleteBuyerReviewAction(id: string) {
    return apiFetch<{ success: boolean }>(`/buyer/reviews/${id}`, {
        method: "DELETE",
    });
}

export function getBuyerProfileAction() {
    return apiFetch<BuyerProfileData>("/buyer/profile");
}

export function updateBuyerProfileAction(payload: {
    name?: string;
    phone?: string;
    bio?: string;
    image?: string;
}) {
    return apiFetch<{ success: boolean }>("/buyer/profile", {
        method: "PUT",
        body: JSON.stringify(payload),
    });
}

