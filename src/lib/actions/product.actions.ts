import { apiFetch } from "./api";

export interface PublicProduct {
    _id: string;
    sellerId: string;
    sellerName: string;
    name: string;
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
    averageRating?: number;
    reviewCount?: number;
    createdAt: string;
    updatedAt?: string;
}

export interface ExploreProductsResponse {
    items: PublicProduct[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

export interface ProductDetailResponse {
    product: PublicProduct;
    seller: {
        _id: string;
        name?: string;
        storeName?: string;
        image?: string;
        bio?: string;
        createdAt?: string;
    };
    reviews: {
        _id: string;
        buyerName: string;
        rating: number;
        comment: string;
        createdAt: string;
    }[];
    ratingSummary: {
        averageRating: number;
        totalReviews: number;
        breakdown: Record<number, number>;
    };
    moreFromSeller: PublicProduct[];
}

export interface PublicSellerResponse {
    seller: {
        _id: string;
        name?: string;
        storeName?: string;
        image?: string;
        bio?: string;
        createdAt?: string;
        totalProducts: number;
        averageRating: number;
    };
    products: PublicProduct[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

export function getPublicProductsAction(params: {
    q?: string;
    category?: string[];
    minPrice?: string;
    maxPrice?: string;
    rating?: string;
    fileType?: string[];
    sort?: string;
    page?: number;
}) {
    const query = new URLSearchParams();
    if (params.q?.trim()) query.set("q", params.q.trim());
    if (params.category && params.category.length > 0) {
        query.set("category", params.category.join(","));
    }
    if (params.minPrice) query.set("minPrice", params.minPrice);
    if (params.maxPrice) query.set("maxPrice", params.maxPrice);
    if (params.rating) query.set("rating", params.rating);
    if (params.fileType && params.fileType.length > 0) {
        query.set("fileType", params.fileType.join(","));
    }
    if (params.sort) query.set("sort", params.sort);
    if (params.page) query.set("page", String(params.page));

    return apiFetch<ExploreProductsResponse>(`/products?${query.toString()}`);
}

export function getPublicProductDetailAction(id: string) {
    return apiFetch<ProductDetailResponse>(`/products/${id}`);
}

export function getPublicSellerProfileAction(
    sellerId: string,
    params: { sort?: string; page?: number } = {}
) {
    const query = new URLSearchParams();
    if (params.sort) query.set("sort", params.sort);
    if (params.page) query.set("page", String(params.page));
    return apiFetch<PublicSellerResponse>(
        `/products/seller/${sellerId}?${query.toString()}`
    );
}

