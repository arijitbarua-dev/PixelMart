"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Check, Clock, X } from "lucide-react";
import { cn } from "cn";
import {
    getAdminProductDetailAction,
    updateAdminProductStatusAction,
    type AdminProductItem,
} from "@/lib/actions/admin.actions";
import { buttonVariants } from "@/components/ui/button";

export default function AdminProductDetailPage() {
    const { id } = useParams<{ id: string }>();
    const [product, setProduct] = useState<AdminProductItem | null>(null);
    const [loading, setLoading] = useState(true);
    const [checks, setChecks] = useState([false, false, false]);
    const [showRejectModal, setShowRejectModal] = useState(false);
    const [reason, setReason] = useState("Preview images are missing or unclear");
    const [details, setDetails] = useState("");
    const [error, setError] = useState("");

    const [refreshTick, setRefreshTick] = useState(0);

    useEffect(() => {
        if (!id) return;
        let active = true;
        getAdminProductDetailAction(id)
            .then((res) => {
                if (active) setProduct(res);
            })
            .catch((err) => {
                if (active) setError(err instanceof Error ? err.message : "Failed to load product");
            })
            .finally(() => {
                if (active) setLoading(false);
            });
        return () => {
            active = false;
        };
    }, [id, refreshTick]);

    const toggleCheck = (idx: number) => {
        setChecks((prev) => prev.map((v, i) => (i === idx ? !v : v)));
    };

    const allChecked = checks.every(Boolean);

    const handleApprove = async () => {
        if (!product) return;
        await updateAdminProductStatusAction(product._id, "approved");
        setRefreshTick((t) => t + 1);
    };

    const handleReject = async () => {
        if (!product) return;
        await updateAdminProductStatusAction(
            product._id,
            "rejected",
            details.trim() || reason
        );
        setShowRejectModal(false);
        setDetails("");
        setRefreshTick((t) => t + 1);
    };

    if (loading) {
        return <div className="mx-auto max-w-6xl py-10 text-[14px] text-[#64748B]">Loading product...</div>;
    }

    if (!product) {
        return <div className="mx-auto max-w-6xl py-10 text-[14px] text-[#B91C1C]">{error || "Product not found."}</div>;
    }

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                        {product.name}
                    </h1>
                    {product.status === "pending" && (
                        <span className="inline-flex items-center gap-1 bg-[#FEF3C7] px-2.5 py-1 text-[11.5px] font-semibold text-[#92400E]">
                            <Clock className="size-3" />
                            Pending
                        </span>
                    )}
                    {product.status === "approved" && (
                        <span className="inline-flex items-center gap-1 bg-[#DCFCE7] px-2.5 py-1 text-[11.5px] font-semibold text-[#166534]">
                            <Check className="size-3" />
                            Approved
                        </span>
                    )}
                    {product.status === "rejected" && (
                        <span className="inline-flex items-center gap-1 bg-[#FEE2E2] px-2.5 py-1 text-[11.5px] font-semibold text-[#B91C1C]">
                            <X className="size-3" />
                            Rejected
                        </span>
                    )}
                </div>

                <Link
                    href="/admin/products"
                    className="text-[13px] font-medium text-[#0D1025] underline underline-offset-4 hover:text-[#1E3CFF]"
                >
                    Back to Products
                </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="space-y-6 lg:col-span-7">
                    <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <h2 className="text-[16px] font-semibold text-[#0D1025]">Images</h2>
                        <div className="mt-4 aspect-[16/10] w-full overflow-hidden bg-[#F1F5F9]">
                            {product.thumbnailUrl && (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                    src={product.thumbnailUrl}
                                    alt={product.name}
                                    className="h-full w-full object-cover"
                                />
                            )}
                        </div>
                        {product.previewImages && product.previewImages.length > 0 && (
                            <div className="mt-3 grid grid-cols-3 gap-3">
                                {product.previewImages.map((img, i) => (
                                    <div key={i} className="aspect-[16/10] overflow-hidden bg-[#F1F5F9]">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={img} alt="" className="h-full w-full object-cover" />
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>

                    <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <h2 className="text-[16px] font-semibold text-[#0D1025]">
                            Description
                        </h2>
                        <p className="mt-3 text-[13.5px] leading-[1.6] text-[#475569]">
                            {product.fullDescription || product.shortDescription}
                        </p>

                        {product.tags && product.tags.length > 0 && (
                            <div className="mt-4 flex flex-wrap gap-2">
                                {product.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="bg-[#EEF2FF] px-3 py-1 text-[12px] font-medium text-[#1E293B]"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        )}
                    </section>
                </div>

                <div className="space-y-6 lg:col-span-5">
                    <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <h2 className="text-[16px] font-semibold text-[#0D1025]">
                            Submission
                        </h2>
                        <p className="mt-3 text-[14px] font-semibold text-[#0D1025]">
                            {product.sellerName}
                        </p>

                        <dl className="mt-5 space-y-3 text-[13px]">
                            <div className="flex items-center justify-between">
                                <dt className="text-[#64748B]">Category</dt>
                                <dd className="font-semibold text-[#0D1025]">{product.category}</dd>
                            </div>
                            <div className="flex items-center justify-between">
                                <dt className="text-[#64748B]">Regular price</dt>
                                <dd className="font-semibold text-[#0D1025]">
                                    ৳{product.regularPrice.toLocaleString()}
                                </dd>
                            </div>
                            <div className="flex items-center justify-between">
                                <dt className="text-[#64748B]">Discount price</dt>
                                <dd className="font-semibold text-[#0D1025]">
                                    {product.discountPrice ? `৳${product.discountPrice.toLocaleString()}` : "None"}
                                </dd>
                            </div>
                            <div className="flex items-center justify-between">
                                <dt className="text-[#64748B]">File type</dt>
                                <dd className="font-semibold text-[#0D1025]">{product.fileType || "—"}</dd>
                            </div>
                            <div className="flex items-center justify-between">
                                <dt className="text-[#64748B]">File size</dt>
                                <dd className="font-semibold text-[#0D1025]">{product.fileSize || "—"}</dd>
                            </div>
                            <div className="flex items-center justify-between">
                                <dt className="text-[#64748B]">Submitted</dt>
                                <dd className="font-semibold text-[#0D1025]">
                                    {new Date(product.createdAt).toLocaleDateString()}
                                </dd>
                            </div>
                        </dl>
                    </section>

                    <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <h2 className="text-[16px] font-semibold text-[#0D1025]">Decision</h2>
                        <p className="mt-3 text-[12.5px] font-semibold text-[#0D1025]">
                            Check before you approve
                        </p>

                        <div className="mt-3 space-y-2.5">
                            {[
                                "The previews show the real product",
                                "The file opens and matches the description",
                                "The category, price and tags are correct",
                            ].map((label, idx) => (
                                <label
                                    key={label}
                                    className="flex cursor-pointer items-center gap-2.5 text-[12.5px] text-[#1E293B]"
                                >
                                    <input
                                        type="checkbox"
                                        checked={checks[idx]}
                                        onChange={() => toggleCheck(idx)}
                                        className="size-3.5 accent-[#1E3CFF]"
                                    />
                                    <span>{label}</span>
                                </label>
                            ))}
                        </div>

                        <div className="mt-5 space-y-2.5">
                            <button
                                type="button"
                                onClick={handleApprove}
                                disabled={!allChecked && product.status === "pending"}
                                className={cn(
                                    buttonVariants({ size: "default" }),
                                    "h-10 w-full rounded-none bg-[#1E3CFF] text-[13.5px] font-medium text-white hover:bg-[#1630D9] disabled:opacity-60"
                                )}
                                style={{
                                    clipPath:
                                        "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))",
                                }}
                            >
                                Approve product
                            </button>

                            <button
                                type="button"
                                onClick={() => setShowRejectModal(true)}
                                className="h-10 w-full cursor-pointer border border-[#B91C1C] bg-white text-[13.5px] font-medium text-[#B91C1C] hover:bg-[#FEF2F2]"
                            >
                                Reject product
                            </button>
                        </div>

                        <p className="mt-3 text-[11.5px] text-[#64748B]">
                            Rejecting asks for a reason, and the seller sees it.
                        </p>
                    </section>
                </div>
            </div>

            {showRejectModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div
                        className="w-full max-w-md border border-[#E2E8F0] bg-white p-6"
                        style={{ boxShadow: "8px 8px 0px #1E3CFF" }}
                    >
                        <h2 className="text-[20px] font-bold text-[#0D1025]">
                            Reject {product.name}?
                        </h2>
                        <div className="mt-4 space-y-2">
                            {[
                                "Preview images are missing or unclear",
                                "The file does not match the description",
                                "The work belongs to someone else",
                                "Another reason",
                            ].map((r) => (
                                <label key={r} className="flex items-center gap-2 text-[13px]">
                                    <input
                                        type="radio"
                                        checked={reason === r}
                                        onChange={() => setReason(r)}
                                        className="accent-[#1E3CFF]"
                                    />
                                    <span>{r}</span>
                                </label>
                            ))}
                        </div>
                        <textarea
                            rows={3}
                            value={details}
                            onChange={(e) => setDetails(e.target.value)}
                            placeholder="Tell the seller exactly what to fix"
                            className="mt-4 w-full border border-[#CBD5E1] p-3 text-[13px]"
                        />
                        <div className="mt-4 flex gap-3">
                            <button
                                type="button"
                                onClick={handleReject}
                                className="h-10 bg-[#B91C1C] px-5 text-[13px] font-medium text-white"
                            >
                                Reject product
                            </button>
                            <button
                                type="button"
                                onClick={() => setShowRejectModal(false)}
                                className="h-10 border border-[#0D1025] px-5 text-[13px] font-medium text-[#0D1025]"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
