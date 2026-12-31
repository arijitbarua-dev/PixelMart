import { apiFetch } from "./api";

export interface SellerOverviewData {
    totalProducts: number;
    approvedProducts: number;
    pendingProducts: number;
    rejectedProducts: number;
    totalSales: number;
    estimatedEarnings: number;
    averageRating: number;
    totalReviews: number;
    monthlyCharts: {
        month: string;
        sales: number;
        grossSales: number;
        netEarnings: number;
    }[];
    bestSellingProducts: {
        productId: string;
        title: string;
        price: number;
        sold: number;
        netEarnings: number;
    }[];
}

export interface SellerProductItem {
    _id: string;
    name: string;
    category: string;
    tags?: string[];
    shortDescription?: string;
    fullDescription?: string;
    regularPrice: number;
    discountPrice?: number | null;
    thumbnailUrl?: string;
    previewImages?: string[];
    storageKey?: string;
    fileType?: string;
    fileSize?: string;
    status: "approved" | "pending" | "rejected" | "archived";
    rejectionReason?: string | null;
    createdAt: string;
}

export interface SellerProductsResponse {
    items: SellerProductItem[];
    total: number;
    page: number;
    totalPages: number;
}

export interface SellerSaleItem {
    orderId: string;
    product: string;
    productId: string;
    purchaseDate: string;
    quantity: number;
    grossSale: number;
    commission: number;
    netEarnings: number;
}

export interface SellerEarningsResponse {
    totalGrossSales: number;
    platformCommission: number;
    estimatedNetEarnings: number;
    monthlyBreakdown: {
        month: string;
        paidSales: number;
        grossSales: number;
        commission: number;
        netEarnings: number;
    }[];
}

export interface SellerReviewItem {
    _id: string;
    productId: string;
    productTitle?: string;
    buyerName?: string;
    rating: number;
    comment: string;
    createdAt: string;
}

export interface SellerProfileData {
    _id: string;
    name: string;
    email: string;
    image?: string;
    role: string;
    blocked?: boolean;
    storeName?: string;
    bio?: string;
    phone?: string;
    contactEmail?: string;
    website?: string;
    createdAt?: string;
}

export function getSellerOverviewAction() {
    return apiFetch<SellerOverviewData>("/seller/overview");
}

export function uploadSellerProductFileAction(payload: {
    fileName: string;
    fileType: string;
    fileSizeBytes: number;
    base64Data: string;
}) {
    return apiFetch<{ storageKey: string; fileType: string; fileSize: string }>(
        "/seller/products/upload-file",
        { method: "POST", body: JSON.stringify(payload) }
    );
}

export function createSellerProductAction(payload: Record<string, unknown>) {
    return apiFetch<{ insertedId: string; status: string }>("/seller/products", {
        method: "POST",
        body: JSON.stringify(payload),
    });
}

export function getSellerProductsAction(params: {
    page?: number;
    status?: string;
    category?: string;
    search?: string;
}) {
    const query = new URLSearchParams();
    if (params.page) query.set("page", String(params.page));
    if (params.status && params.status !== "All") query.set("status", params.status);
    if (params.category && params.category !== "All") query.set("category", params.category);
    if (params.search?.trim()) query.set("search", params.search.trim());
    return apiFetch<SellerProductsResponse>(`/seller/products?${query.toString()}`);
}

export function getSellerProductByIdAction(id: string) {
    return apiFetch<SellerProductItem>(`/seller/products/${id}`);
}

export function updateSellerProductAction(id: string, payload: Record<string, unknown>) {
    return apiFetch<{ success: boolean; status: string }>(`/seller/products/${id}`, {
        method: "PUT",
        body: JSON.stringify(payload),
    });
}

export function archiveSellerProductAction(id: string) {
    return apiFetch<{ success: boolean; status: string }>(
        `/seller/products/${id}/archive`,
        { method: "PATCH" }
    );
}

export function deleteSellerProductAction(id: string) {
    return apiFetch<{ success: boolean }>(`/seller/products/${id}`, {
        method: "DELETE",
    });
}

export function getSellerSalesAction(params: {
    search?: string;
    from?: string;
    to?: string;
    page?: number;
}) {
    const query = new URLSearchParams();
    if (params.page) query.set("page", String(params.page));
    if (params.search?.trim()) query.set("search", params.search.trim());
    if (params.from) query.set("from", params.from);
    if (params.to) query.set("to", params.to);
    return apiFetch<{ items: SellerSaleItem[]; page: number }>(
        `/seller/sales?${query.toString()}`
    );
}

export function getSellerEarningsAction() {
    return apiFetch<SellerEarningsResponse>("/seller/earnings");
}

export function getSellerReviewsAction(params: {
    productId?: string;
    rating?: string;
}) {
    const query = new URLSearchParams();
    if (params.productId && params.productId !== "All") {
        query.set("productId", params.productId);
    }
    if (params.rating && params.rating !== "All") {
        query.set("rating", params.rating);
    }
    return apiFetch<SellerReviewItem[]>(`/seller/reviews?${query.toString()}`);
}

export function getSellerProfileAction() {
    return apiFetch<SellerProfileData>("/seller/profile");
}

export function updateSellerProfileAction(payload: Record<string, unknown>) {
    return apiFetch<{ success: boolean; message: string }>("/seller/profile", {
        method: "PUT",
        body: JSON.stringify(payload),
    });
}

