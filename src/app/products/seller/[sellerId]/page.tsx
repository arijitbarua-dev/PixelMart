"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Star } from "lucide-react";
import { cn } from "cn";
import {
    getPublicSellerProfileAction,
    type PublicSellerResponse,
} from "@/lib/actions/product.actions";
import { buttonVariants } from "@/components/ui/button";

export default function SellerPublicProfilePage() {
    const { sellerId } = useParams<{ sellerId: string }>();
    const [data, setData] = useState<PublicSellerResponse | null>(null);
    const [sort, setSort] = useState("popular");
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!sellerId) return;
        let active = true;
        getPublicSellerProfileAction(sellerId, { sort, page })
            .then((res) => {
                if (active) setData(res);
            })
            .catch((err) => {
                if (active) setError(err instanceof Error ? err.message : "Seller not found");
            })
            .finally(() => {
                if (active) setLoading(false);
            });
        return () => {
            active = false;
        };
    }, [sellerId, sort, page]);

    if (loading) {
        return <main className="mx-auto min-h-screen max-w-7xl px-4 py-12 text-[14px] text-[#64748B]">Loading seller...</main>;
    }

    if (!data) {
        return <main className="mx-auto min-h-screen max-w-7xl px-4 py-12 text-[14px] text-[#B91C1C]">{error || "Seller not found."}</main>;
    }

    const { seller, products, totalPages } = data;
    const storeName = seller.storeName || seller.name || "Creator";

    return (
        <main className="min-h-screen w-full bg-white font-sans">
            {/* Yellow Banner matching sample UI */}
            <section className="w-full bg-[#FACC35] py-12">
                <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
                    <div className="flex size-28 shrink-0 items-center justify-center overflow-hidden bg-white text-[28px] font-bold text-[#0D1025]">
                        {seller.image ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                                src={seller.image}
                                alt={storeName}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            storeName.slice(0, 2).toUpperCase()
                        )}
                    </div>

                    <div>
                        <h1 className="text-[32px] font-bold tracking-[-0.02em] text-[#0D1025] sm:text-[38px]">
                            {storeName}
                        </h1>
                        {seller.bio && (
                            <p className="mt-2 max-w-2xl text-[14.5px] leading-[1.6] text-[#1E293B]">
                                {seller.bio}
                            </p>
                        )}
                        <div className="mt-4 flex flex-wrap items-center gap-6 text-[13px] font-semibold text-[#0D1025]">
                            <span>{seller.totalProducts} products</span>
                            <span>{seller.averageRating || "—"} average rating</span>
                            {seller.createdAt && (
                                <span>
                                    Selling since{" "}
                                    {new Date(seller.createdAt).toLocaleDateString("en-US", {
                                        month: "long",
                                        year: "numeric",
                                    })}
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Products Grid */}
            <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <h2 className="text-[24px] font-bold text-[#0D1025]">
                        Products by {storeName}
                    </h2>
                    <div className="flex items-center gap-2.5">
                        <span className="text-[12.5px] text-[#64748B]">Sort by</span>
                        <select
                            value={sort}
                            onChange={(e) => {
                                setPage(1);
                                setSort(e.target.value);
                            }}
                            className="h-9 border border-[#CBD5E1] bg-white px-3 text-[13px] text-[#0D1025]"
                        >
                            <option value="popular">Best selling</option>
                            <option value="recent">Recently added</option>
                            <option value="rating">Highest rated</option>
                            <option value="price_asc">Price: low to high</option>
                        </select>
                    </div>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {products.map((product) => (
                        <article
                            key={product._id}
                            className="flex flex-col border border-[#E2E8F0] bg-white"
                        >
                            <div className="aspect-[16/10] w-full overflow-hidden bg-[#EEF2FF]">
                                {product.thumbnailUrl && (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img
                                        src={product.thumbnailUrl}
                                        alt={product.name}
                                        className="h-full w-full object-cover"
                                    />
                                )}
                            </div>
                            <div className="flex flex-1 flex-col p-4">
                                <div className="flex items-center justify-between text-[12px] text-[#64748B]">
                                    <span>{product.category}</span>
                                    <span className="inline-flex items-center gap-1 font-semibold text-[#0D1025]">
                                        <Star className="size-3.5 fill-[#1E3CFF] text-[#1E3CFF]" />
                                        {product.averageRating || "New"}
                                    </span>
                                </div>
                                <h3 className="mt-1.5 text-[15.5px] font-semibold text-[#0D1025]">
                                    {product.name}
                                </h3>
                                <p className="mt-1 text-[12.5px] text-[#64748B]">
                                    By {storeName}
                                </p>
                                <div className="mt-5 flex items-center justify-between">
                                    <span className="text-[16px] font-bold text-[#0D1025]">
                                        ৳{(product.discountPrice ?? product.regularPrice).toLocaleString()}
                                    </span>
                                    <Link
                                        href={`/products/${product._id}`}
                                        className={cn(
                                            buttonVariants({ variant: "outline", size: "sm" }),
                                            "h-8 rounded-none border-[#0D1025] px-3.5 text-[12px] font-medium text-[#0D1025]"
                                        )}
                                    >
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                {totalPages > 1 && (
                    <div className="mt-8 flex items-center justify-between border-t border-[#E2E8F0] pt-5 text-[12.5px] text-[#64748B]">
                        <span>
                            Page {page} of {totalPages}
                        </span>
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                disabled={page <= 1}
                                onClick={() => setPage((p) => Math.max(1, p - 1))}
                                className="border border-[#E2E8F0] px-3 py-1.5 text-[#0D1025] disabled:opacity-40"
                            >
                                Previous
                            </button>
                            <button
                                type="button"
                                disabled={page >= totalPages}
                                onClick={() => setPage((p) => p + 1)}
                                className="border border-[#E2E8F0] px-3 py-1.5 text-[#0D1025] disabled:opacity-40"
                            >
                                Next
                            </button>
                        </div>
                    </div>
                )}
            </section>
        </main>
    );
}

