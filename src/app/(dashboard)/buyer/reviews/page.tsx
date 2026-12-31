"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { cn } from "cn";
import {
    createBuyerReviewAction,
    deleteBuyerReviewAction,
    getBuyerReviewsAction,
    updateBuyerReviewAction,
    type BuyerPendingReview,
    type BuyerReviewItem,
} from "@/lib/actions/buyer.actions";
import { buttonVariants } from "@/components/ui/button";

export default function BuyerReviewsPage() {
    const [reviews, setReviews] = useState<BuyerReviewItem[]>([]);
    const [pendingReviews, setPendingReviews] = useState<BuyerPendingReview[]>([]);
    const [selectedProduct, setSelectedProduct] = useState<BuyerPendingReview | null>(null);
    const [rating, setRating] = useState(4);
    const [comment, setComment] = useState("");
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editComment, setEditComment] = useState("");
    const [editRating, setEditRating] = useState(5);
    const [refreshTick, setRefreshTick] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;
        getBuyerReviewsAction()
            .then((res) => {
                if (!active) return;
                setReviews(res.reviews);
                setPendingReviews(res.pendingReviews);
                if (res.pendingReviews.length > 0 && !selectedProduct) {
                    setSelectedProduct(res.pendingReviews[0]);
                }
                setError("");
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
    }, [refreshTick, selectedProduct]);

    const handlePostReview = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedProduct) return;
        setError("");
        try {
            await createBuyerReviewAction({
                productId: selectedProduct.productId,
                productTitle: selectedProduct.title,
                sellerId: selectedProduct.sellerId,
                rating,
                comment,
            });
            setComment("");
            setSelectedProduct(null);
            setRefreshTick((t) => t + 1);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to post review");
        }
    };

    const handleSaveEdit = async (id: string) => {
        await updateBuyerReviewAction(id, {
            rating: editRating,
            comment: editComment,
        });
        setEditingId(null);
        setRefreshTick((t) => t + 1);
    };

    const handleDelete = async (id: string) => {
        await deleteBuyerReviewAction(id);
        setRefreshTick((t) => t + 1);
    };

    const activeTarget = selectedProduct || pendingReviews[0] || null;
    const alsoWaiting = pendingReviews.filter(
        (p) => p.productId !== activeTarget?.productId
    );

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                My Reviews
            </h1>

            {error && (
                <div className="border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-[13px] text-[#B91C1C]">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Left: Reviews you wrote */}
                <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6 lg:col-span-7">
                    <h2 className="text-[16px] font-semibold text-[#0D1025]">
                        Reviews you wrote
                    </h2>

                    <div className="mt-4 divide-y divide-[#E2E8F0]">
                        {loading ? (
                            <div className="h-32 animate-pulse bg-slate-50" />
                        ) : reviews.length === 0 ? (
                            <p className="py-6 text-[13.5px] text-[#64748B]">
                                You have not written any reviews yet.
                            </p>
                        ) : (
                            reviews.map((rev) => (
                                <div key={rev._id} className="py-5 first:pt-2 last:pb-2">
                                    <div className="flex flex-wrap items-start justify-between gap-3">
                                        <div className="flex items-center gap-3">
                                            <div className="h-10 w-12 shrink-0 border border-[#E2E8F0] bg-[#B8EBD0]" />
                                            <div>
                                                <p className="text-[14px] font-semibold text-[#0D1025]">
                                                    {rev.productTitle || rev.productId}
                                                </p>
                                                <p className="text-[12px] text-[#64748B]">
                                                    Reviewed on{" "}
                                                    {new Date(rev.createdAt).toLocaleDateString()}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-0.5">
                                            {Array.from({ length: 5 }).map((_, i) => (
                                                <Star
                                                    key={i}
                                                    className={cn(
                                                        "size-4",
                                                        i < rev.rating
                                                            ? "fill-[#1E3CFF] text-[#1E3CFF]"
                                                            : "fill-[#CBD5E1] text-[#CBD5E1]"
                                                    )}
                                                />
                                            ))}
                                        </div>
                                    </div>

                                    {editingId === rev._id ? (
                                        <div className="mt-3 space-y-2.5">
                                            <div className="flex items-center gap-1">
                                                {[1, 2, 3, 4, 5].map((star) => (
                                                    <button
                                                        key={star}
                                                        type="button"
                                                        onClick={() => setEditRating(star)}
                                                    >
                                                        <Star
                                                            className={cn(
                                                                "size-4",
                                                                star <= editRating
                                                                    ? "fill-[#1E3CFF] text-[#1E3CFF]"
                                                                    : "fill-[#CBD5E1] text-[#CBD5E1]"
                                                            )}
                                                        />
                                                    </button>
                                                ))}
                                            </div>
                                            <textarea
                                                rows={3}
                                                value={editComment}
                                                onChange={(e) => setEditComment(e.target.value)}
                                                className="w-full border border-[#CBD5E1] p-2.5 text-[13px]"
                                            />
                                            <div className="flex gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => handleSaveEdit(rev._id)}
                                                    className="bg-[#1E3CFF] px-3 py-1.5 text-[12px] font-medium text-white"
                                                >
                                                    Save
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => setEditingId(null)}
                                                    className="border border-[#0D1025] px-3 py-1.5 text-[12px]"
                                                >
                                                    Cancel
                                                </button>
                                            </div>
                                        </div>
                                    ) : (
                                        <>
                                            <p className="mt-3 text-[13.5px] leading-[1.6] text-[#1E293B]">
                                                {rev.comment}
                                            </p>
                                            <div className="mt-3 flex items-center gap-4 text-[12.5px] font-medium">
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setEditingId(rev._id);
                                                        setEditRating(rev.rating);
                                                        setEditComment(rev.comment);
                                                    }}
                                                    className="cursor-pointer text-[#0D1025] underline underline-offset-4"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => handleDelete(rev._id)}
                                                    className="cursor-pointer text-[#B91C1C] underline underline-offset-4"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </>
                                    )}
                                </div>
                            ))
                        )}
                    </div>
                </section>

                {/* Right: Write a review + Also waiting */}
                <div className="space-y-6 lg:col-span-5">
                    <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <h2 className="text-[16px] font-semibold text-[#0D1025]">
                            Write a review
                        </h2>

                        {!activeTarget ? (
                            <p className="mt-3 text-[13px] text-[#64748B]">
                                No purchased products waiting for a review.
                            </p>
                        ) : (
                            <form onSubmit={handlePostReview} className="mt-4 space-y-4">
                                <div className="flex items-center gap-3">
                                    <div className="h-10 w-12 shrink-0 border border-[#E2E8F0] bg-[#DCE5FF]" />
                                    <div>
                                        <p className="text-[13.5px] font-semibold text-[#0D1025]">
                                            {activeTarget.title}
                                        </p>
                                        <p className="text-[12px] text-[#64748B]">
                                            Bought on{" "}
                                            {new Date(activeTarget.boughtAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>

                                <div>
                                    <p className="text-[12.5px] font-medium text-[#0D1025]">
                                        Your rating
                                    </p>
                                    <div className="mt-2 flex items-center gap-2">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <button
                                                key={star}
                                                type="button"
                                                onClick={() => setRating(star)}
                                                className="cursor-pointer"
                                            >
                                                <Star
                                                    className={cn(
                                                        "size-6",
                                                        star <= rating
                                                            ? "fill-[#1E3CFF] text-[#1E3CFF]"
                                                            : "fill-[#CBD5E1] text-[#CBD5E1]"
                                                    )}
                                                />
                                            </button>
                                        ))}
                                        <span className="ml-2 text-[13px] font-semibold text-[#0D1025]">
                                            {rating} out of 5
                                        </span>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-[12.5px] font-medium text-[#0D1025]">
                                        Your review
                                    </label>
                                    <textarea
                                        rows={4}
                                        required
                                        value={comment}
                                        onChange={(e) => setComment(e.target.value)}
                                        placeholder="What worked well, and what could be better?"
                                        className="mt-1.5 w-full rounded-none border border-[#CBD5E1] bg-white p-3 text-[13px] text-[#0D1025] placeholder:text-[#94A3B8] focus:border-[#1E3CFF] focus:outline-none"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className={cn(
                                        buttonVariants({ size: "default" }),
                                        "h-10 w-full rounded-none bg-[#1E3CFF] text-[13.5px] font-medium text-white hover:bg-[#1630D9]"
                                    )}
                                    style={{
                                        clipPath:
                                            "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))",
                                    }}
                                >
                                    Post review
                                </button>
                            </form>
                        )}
                    </section>

                    {alsoWaiting.length > 0 && (
                        <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                            <h2 className="text-[16px] font-semibold text-[#0D1025]">
                                Also waiting for a review
                            </h2>

                            <div className="mt-4 space-y-4">
                                {alsoWaiting.map((item) => (
                                    <div key={item.productId} className="space-y-3">
                                        <div className="flex items-center gap-3">
                                            <div className="h-10 w-12 shrink-0 border border-[#E2E8F0] bg-[#FAD2C4]" />
                                            <div>
                                                <p className="text-[13.5px] font-semibold text-[#0D1025]">
                                                    {item.title}
                                                </p>
                                                <p className="text-[12px] text-[#64748B]">
                                                    Bought on{" "}
                                                    {new Date(item.boughtAt).toLocaleDateString()}
                                                </p>
                                            </div>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => setSelectedProduct(item)}
                                            className={cn(
                                                buttonVariants({ variant: "outline" }),
                                                "h-10 w-full cursor-pointer rounded-none border-[#0D1025] bg-white text-[13px] font-medium text-[#0D1025]"
                                            )}
                                        >
                                            Write a review
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </div>
        </div>
    );
}

