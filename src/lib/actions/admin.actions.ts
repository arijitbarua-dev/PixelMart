import { apiFetch } from "./api";

export interface AdminOverviewData {
    totalUsers: number;
    buyers: number;
    sellers: number;
    totalProducts: number;
    pendingApprovals: number;
    totalOrders: number;
    verifiedGrossRevenue: number;
    monthlyCharts: {
        month: string;
        orders: number;
        revenue: number;
        registrations: number;
    }[];
    productsByCategory: {
        category: string;
        count: number;
    }[];
}

export interface AdminUserItem {
    _id: string;
    name: string;
    email: string;
    image?: string;
    role: string;
    blocked?: boolean;
    phone?: string;
    createdAt?: string;
}

export interface AdminUserDetailResponse {
    user: AdminUserItem;
    stats: {
        paidOrders: number;
        totalSpent: number;
        reviewsWritten: number;
    };
    paidOrders: {
        _id: string;
        orderCode?: string;
        totalAmount: number;
        createdAt: string;
        items?: { title: string }[];
    }[];
}

export interface AdminSellerApplication {
    _id: string;
    userId: string;
    userName: string;
    userEmail: string;
    storeName: string;
    storeDescription: string;
    category: string;
    phone: string;
    portfolio?: string;
    status: "pending" | "approved" | "rejected";
    rejectionReason?: string | null;
    createdAt: string;
}

export interface AdminProductItem {
    _id: string;
    name: string;
    sellerId: string;
    sellerName: string;
    category: string;
    tags?: string[];
    shortDescription?: string;
    fullDescription?: string;
    regularPrice: number;
    discountPrice?: number | null;
    thumbnailUrl?: string;
    previewImages?: string[];
    fileType?: string;
    fileSize?: string;
    status: "pending" | "approved" | "rejected" | "archived";
    rejectionReason?: string | null;
    createdAt: string;
}

export interface AdminOrderItem {
    _id: string;
    orderCode?: string;
    buyerId: string;
    buyerName?: string;
    buyerEmail?: string;
    items?: {
        productId: string;
        title: string;
        sellerName?: string;
        fileType?: string;
        fileSize?: string;
        price: number;
        quantity?: number;
    }[];
    subtotal?: number;
    discount?: number;
    totalAmount: number;
    status: string;
    paymentStatus: string;
    transactionId?: string;
    gateway?: string;
    createdAt: string;
    updatedAt?: string;
}

export interface AdminPaymentItem {
    _id: string;
    transactionId: string;
    orderId: string;
    buyerName?: string;
    buyerEmail?: string;
    gateway: string;
    gatewayStatus: string;
    validationId: string;
    paymentMethod: string;
    currency: string;
    amount: number;
    status: "paid" | "failed" | "pending";
    validatedAt?: string;
    createdAt: string;
}

export function getAdminOverviewAction() {
    return apiFetch<AdminOverviewData>("/admin/overview");
}

export function getAdminUsersAction(params: {
    search?: string;
    role?: string;
    status?: string;
    page?: number;
}) {
    const query = new URLSearchParams();
    if (params.page) query.set("page", String(params.page));
    if (params.search?.trim()) query.set("search", params.search.trim());
    if (params.role && params.role !== "All") query.set("role", params.role);
    if (params.status && params.status !== "All") query.set("status", params.status);
    return apiFetch<{ items: AdminUserItem[]; total: number; page: number }>(
        `/admin/users?${query.toString()}`
    );
}

export function getAdminUserDetailsAction(id: string) {
    return apiFetch<AdminUserDetailResponse>(`/admin/users/${id}`);
}

export function updateAdminUserRoleAction(id: string, role: string) {
    return apiFetch<{ success: boolean; role: string }>(`/admin/users/${id}/role`, {
        method: "PATCH",
        body: JSON.stringify({ role }),
    });
}

export function toggleAdminUserBlockAction(id: string, blocked: boolean) {
    return apiFetch<{ success: boolean; blocked: boolean }>(
        `/admin/users/${id}/block`,
        { method: "PATCH", body: JSON.stringify({ blocked }) }
    );
}

export function getAdminSellerApplicationsAction(params: {
    search?: string;
    status?: string;
    page?: number;
}) {
    const query = new URLSearchParams();
    if (params.page) query.set("page", String(params.page));
    if (params.search?.trim()) query.set("search", params.search.trim());
    if (params.status && params.status !== "All") query.set("status", params.status);
    return apiFetch<{ items: AdminSellerApplication[]; total: number; page: number }>(
        `/admin/sellers?${query.toString()}`
    );
}

export function reviewSellerApplicationAction(
    id: string,
    action: "approve" | "reject",
    reason?: string
) {
    return apiFetch<{ success: boolean; status: string }>(`/admin/sellers/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ action, reason }),
    });
}

export function getAdminProductsAction(params: {
    search?: string;
    status?: string;
    category?: string;
    page?: number;
}) {
    const query = new URLSearchParams();
    if (params.page) query.set("page", String(params.page));
    if (params.search?.trim()) query.set("search", params.search.trim());
    if (params.status && params.status !== "All") query.set("status", params.status);
    if (params.category && params.category !== "All") query.set("category", params.category);
    return apiFetch<{ items: AdminProductItem[]; total: number; page: number }>(
        `/admin/products?${query.toString()}`
    );
}

export function getAdminProductDetailAction(id: string) {
    return apiFetch<AdminProductItem>(`/admin/products/${id}`);
}

export function updateAdminProductStatusAction(
    id: string,
    status: "approved" | "rejected" | "archived",
    reason?: string
) {
    return apiFetch<{ success: boolean; status: string }>(
        `/admin/products/${id}/status`,
        { method: "PATCH", body: JSON.stringify({ status, reason }) }
    );
}

export function deleteAdminProductAction(id: string) {
    return apiFetch<{ success: boolean }>(`/admin/products/${id}`, {
        method: "DELETE",
    });
}

export function getAdminOrdersAction(params: {
    search?: string;
    status?: string;
    page?: number;
}) {
    const query = new URLSearchParams();
    if (params.page) query.set("page", String(params.page));
    if (params.search?.trim()) query.set("search", params.search.trim());
    if (params.status && params.status !== "All") query.set("status", params.status);
    return apiFetch<{ items: AdminOrderItem[]; total: number; page: number }>(
        `/admin/orders?${query.toString()}`
    );
}

export function getAdminOrderDetailAction(id: string) {
    return apiFetch<AdminOrderItem>(`/admin/orders/${id}`);
}

export function getAdminPaymentsAction(params: {
    search?: string;
    status?: string;
    page?: number;
}) {
    const query = new URLSearchParams();
    if (params.page) query.set("page", String(params.page));
    if (params.search?.trim()) query.set("search", params.search.trim());
    if (params.status && params.status !== "All") query.set("status", params.status);
    return apiFetch<{ items: AdminPaymentItem[]; total: number; page: number }>(
        `/admin/payments?${query.toString()}`
    );
}

