"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { cn } from "cn";
import {
    getSellerProductsAction,
    getSellerReviewsAction,
    type SellerProductItem,
    type SellerReviewItem,
} from "@/lib/actions/seller.actions";

export default function SellerReviews() {
    const [reviews, setReviews] = useState<SellerReviewItem[]>([]);
    const [products, setProducts] = useState<SellerProductItem[]>([]);
    const [productFilter, setProductFilter] = useState("All");
    const [ratingFilter, setRatingFilter] = useState("All");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        getSellerProductsAction({ page: 1 })
            .then((res) => setProducts(res.items))
            .catch(() => {});
    }, []);

    useEffect(() => {
        let active = true;
        getSellerReviewsAction({ productId: productFilter, rating: ratingFilter })
            .then((res) => {
                if (active) setReviews(res);
            })
            .catch((err) => {
                if (active) setError(err instanceof Error ? err.message : "Failed to load reviews");
            })
            .finally(() => {
                if (active) setLoading(false);
            });
        return () => {
            active = false;
        };
    }, [productFilter, ratingFilter]);

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                Reviews
            </h1>

            {error && (
                <div className="border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-[13px] text-[#B91C1C]">
                    {error}
                </div>
            )}

            <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                    <div className="sm:col-span-9">
                        <label className="block text-[12.5px] font-medium text-[#0D1025]">
                            Product
                        </label>
                        <select
                            value={productFilter}
                            onChange={(e) => setProductFilter(e.target.value)}
                            className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                        >
                            <option value="All">All products</option>
                            {products.map((p) => (
                                <option key={p._id} value={p._id}>
                                    {p.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="sm:col-span-3">
                        <label className="block text-[12.5px] font-medium text-[#0D1025]">
                            Rating
                        </label>
                        <select
                            value={ratingFilter}
                            onChange={(e) => setRatingFilter(e.target.value)}
                            className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                        >
                            <option value="All">All ratings</option>
                            <option value="5">5 stars</option>
                            <option value="4">4 stars</option>
                            <option value="3">3 stars</option>
                            <option value="2">2 stars</option>
                            <option value="1">1 star</option>
                        </select>
                    </div>
                </div>

                <div className="mt-6 divide-y divide-[#E2E8F0]">
                    {loading ? (
                        <div className="h-32 animate-pulse bg-slate-50" />
                    ) : reviews.length === 0 ? (
                        <p className="py-8 text-[13.5px] text-[#64748B]">
                            No reviews found.
                        </p>
                    ) : (
                        reviews.map((item) => {
                            const reviewer = item.buyerName || "Buyer";
                            return (
                                <div
                                    key={item._id}
                                    className="grid grid-cols-1 gap-4 py-5 md:grid-cols-12"
                                >
                                    <div className="space-y-3 md:col-span-4">
                                        <p className="text-[13.5px] font-semibold text-[#0D1025]">
                                            {item.productTitle || item.productId}
                                        </p>
                                        <div className="flex items-center gap-2.5">
                                            <div className="flex size-8 shrink-0 items-center justify-center bg-[#E0E7FF] text-[11px] font-bold text-[#0D1025]">
                                                {reviewer
                                                    .split(" ")
                                                    .map((p) => p[0])
                                                    .join("")
                                                    .slice(0, 2)
                                                    .toUpperCase()}
                                            </div>
                                            <div>
                                                <p className="text-[12.5px] font-semibold text-[#0D1025]">
                                                    {reviewer}
                                                </p>
                                                <p className="text-[11.5px] text-[#64748B]">
                                                    {new Date(item.createdAt).toLocaleDateString()}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="md:col-span-8">
                                        <div className="flex items-center gap-1">
                                            {Array.from({ length: 5 }).map((_, idx) => (
                                                <Star
                                                    key={idx}
                                                    className={cn(
                                                        "size-4",
                                                        idx < item.rating
                                                            ? "fill-[#1E3CFF] text-[#1E3CFF]"
                                                            : "fill-[#CBD5E1] text-[#CBD5E1]"
                                                    )}
                                                />
                                            ))}
                                        </div>
                                        <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#1E293B]">
                                            {item.comment}
                                        </p>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>

                <p className="mt-3 text-[12px] text-[#64748B]">
                    You can read reviews here. Only the customer who wrote a review can change it.
                </p>
            </section>
        </div>
    );
}
