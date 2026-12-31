"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check, X } from "lucide-react";
import { cn } from "cn";
import {
    getBuyerOverviewAction,
    type BuyerOverviewData,
} from "@/lib/actions/buyer.actions";
import { buttonVariants } from "@/components/ui/button";

export default function BuyerOverviewContent() {
    const [data, setData] = useState<BuyerOverviewData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;
        getBuyerOverviewAction()
            .then((res) => {
                if (active) setData(res);
            })
            .catch((err) => {
                if (active) setError(err instanceof Error ? err.message : "Failed to load overview");
            })
            .finally(() => {
                if (active) setLoading(false);
            });
        return () => {
            active = false;
        };
    }, []);

    if (loading) {
        return <div className="mx-auto max-w-6xl py-10 text-[14px] text-[#64748B]">Loading overview...</div>;
    }

    if (error || !data) {
        return (
            <div className="mx-auto max-w-6xl space-y-4">
                <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                    Overview
                </h1>
                <div className="border border-[#FECACA] bg-[#FEF2F2] p-4 text-[13.5px] text-[#B91C1C]">
                    {error || "Failed to load overview."}
                </div>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                    Overview
                </h1>
                <Link
                    href="/products"
                    className={cn(
                        buttonVariants({ size: "default" }),
                        "h-10 rounded-none bg-[#1E3CFF] px-5 text-[13.5px] font-medium text-white hover:bg-[#1630D9]"
                    )}
                    style={{
                        clipPath:
                            "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))",
                    }}
                >
                    Explore Products
                </Link>
            </div>

            <div className="grid grid-cols-1 divide-y divide-[#E2E8F0] border border-[#E2E8F0] bg-white sm:grid-cols-2 sm:divide-x sm:divide-y-0 xl:grid-cols-4">
                <div className="p-5">
                    <p className="text-[12.5px] text-[#475569]">Total purchases</p>
                    <p className="mt-1.5 text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                        {data.totalPurchases}
                    </p>
                    <p className="mt-1 text-[12px] text-[#64748B]">Paid orders</p>
                </div>
                <div className="p-5">
                    <p className="text-[12.5px] text-[#475569]">Total amount spent</p>
                    <p className="mt-1.5 text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                        ৳{data.totalSpent.toLocaleString()}
                    </p>
                </div>
                <div className="p-5 xl:border-t-0">
                    <p className="text-[12.5px] text-[#475569]">Downloadable products</p>
                    <p className="mt-1.5 text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                        {data.downloadableProducts}
                    </p>
                </div>
                <div className="p-5">
                    <p className="text-[12.5px] text-[#475569]">Reviews written</p>
                    <p className="mt-1.5 text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                        {data.reviewsWritten}
                    </p>
                    <p className="mt-1 text-[12px] text-[#64748B]">
                        {data.waitingForReviewCount} products to review
                    </p>
                </div>
            </div>

            <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                <div className="flex items-center justify-between gap-4">
                    <h2 className="text-[17px] font-semibold text-[#0D1025]">
                        Recent purchases
                    </h2>
                    <Link
                        href="/buyer/purchases"
                        className="text-[13px] font-medium text-[#0D1025] underline underline-offset-4 hover:text-[#1E3CFF]"
                    >
                        See all
                    </Link>
                </div>

                <div className="mt-4 overflow-x-auto">
                    {data.recentPurchases.length === 0 ? (
                        <p className="py-6 text-[13.5px] text-[#64748B]">
                            You have not placed any orders yet.
                        </p>
                    ) : (
                        <table className="w-full min-w-[600px] text-left text-[13px]">
                            <thead>
                                <tr className="bg-[#F8FAFC] text-[12px] font-medium text-[#64748B]">
                                    <th className="px-4 py-3">Order ID</th>
                                    <th className="px-4 py-3">Product</th>
                                    <th className="px-4 py-3">Date</th>
                                    <th className="px-4 py-3">Total</th>
                                    <th className="px-4 py-3">Payment</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0]">
                                {data.recentPurchases.map((order) => (
                                    <tr key={order._id} className="hover:bg-[#F8FAFC]">
                                        <td className="px-4 py-3.5 font-semibold text-[#0D1025]">
                                            <Link href={`/buyer/purchases/${order._id}`} className="hover:text-[#1E3CFF]">
                                                {order.orderCode || order._id}
                                            </Link>
                                        </td>
                                        <td className="px-4 py-3.5 text-[#1E293B]">
                                            {(order.items || []).map((i) => i.title).join(", ") || "—"}
                                        </td>
                                        <td className="px-4 py-3.5 text-[#475569]">
                                            {new Date(order.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-4 py-3.5 font-medium text-[#0D1025]">
                                            ৳{order.totalAmount.toLocaleString()}
                                        </td>
                                        <td className="px-4 py-3.5">
                                            {order.paymentStatus === "paid" ? (
                                                <span className="inline-flex items-center gap-1 bg-[#DCFCE7] px-2.5 py-1 text-[11.5px] font-semibold text-[#166534]">
                                                    <Check className="size-3" />
                                                    Paid
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1 bg-[#FEE2E2] px-2.5 py-1 text-[11.5px] font-semibold text-[#B91C1C]">
                                                    <X className="size-3" />
                                                    Failed
                                                </span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </section>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6 lg:col-span-7">
                    <h2 className="text-[17px] font-semibold text-[#0D1025]">
                        Recent downloads
                    </h2>

                    <div className="mt-4 divide-y divide-[#E2E8F0]">
                        {data.recentDownloads.length === 0 ? (
                            <p className="py-4 text-[13px] text-[#64748B]">
                                No downloads available yet.
                            </p>
                        ) : (
                            data.recentDownloads.map((item) => (
                                <div
                                    key={item.productId}
                                    className="flex flex-wrap items-center justify-between gap-4 py-3.5 first:pt-1 last:pb-1"
                                >
                                    <div>
                                        <p className="text-[13.5px] font-semibold text-[#0D1025]">
                                            {item.title}
                                        </p>
                                        <p className="mt-0.5 text-[12px] text-[#64748B]">
                                            {item.fileType}, {item.fileSize}
                                        </p>
                                    </div>

                                    <Link
                                        href="/buyer/purchases"
                                        className={cn(
                                            buttonVariants({ variant: "outline", size: "sm" }),
                                            "h-9 rounded-none border-[#0D1025] px-4 text-[12.5px] font-medium text-[#0D1025] hover:bg-[#0D1025] hover:text-white"
                                        )}
                                    >
                                        Download
                                    </Link>
                                </div>
                            ))
                        )}
                    </div>
                </section>

                <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6 lg:col-span-5">
                    <h2 className="text-[17px] font-semibold text-[#0D1025]">
                        Waiting for your review
                    </h2>
                    <p className="mt-1 text-[12.5px] text-[#64748B]">
                        Your review helps other buyers decide.
                    </p>

                    <div className="mt-4 divide-y divide-[#E2E8F0]">
                        {data.waitingForReview.length === 0 ? (
                            <p className="py-4 text-[13px] text-[#64748B]">
                                All purchased products have been reviewed.
                            </p>
                        ) : (
                            data.waitingForReview.map((item) => (
                                <div
                                    key={item.productId}
                                    className="flex items-center justify-between gap-3 py-3.5 first:pt-1 last:pb-1"
                                >
                                    <p className="truncate text-[13.5px] font-semibold text-[#0D1025]">
                                        {item.title}
                                    </p>

                                    <Link
                                        href="/buyer/reviews"
                                        className="shrink-0 text-[12.5px] font-medium text-[#0D1025] underline underline-offset-4 hover:text-[#1E3CFF]"
                                    >
                                        Write a review
                                    </Link>
                                </div>
                            ))
                        )}
                    </div>
                </section>
            </div>
        </div>
    );
}
