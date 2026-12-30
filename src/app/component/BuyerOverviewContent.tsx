"use client";

import Link from "next/link";
import { Check, X } from "lucide-react";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";

const recentPurchases = [
    {
        orderId: "PM-10482",
        product: "Dokan storefront template, Express auth starter",
        date: "28 Dec 2026",
        total: "৳3,100",
        status: "Paid" as const,
    },
    {
        orderId: "PM-10391",
        product: "Monsoon illustration pack",
        date: "14 Dec 2026",
        total: "৳1,100",
        status: "Paid" as const,
    },
    {
        orderId: "PM-10355",
        product: "Pulse dashboard UI kit",
        date: "9 Dec 2026",
        total: "৳3,200",
        status: "Failed" as const,
    },
    {
        orderId: "PM-10217",
        product: "Freelance pricing handbook",
        date: "21 Nov 2026",
        total: "৳450",
        status: "Paid" as const,
    },
];

const recentDownloads = [
    {
        id: "dokan",
        title: "Dokan storefront template",
        meta: "ZIP, 48 MB, opened today",
        bg: "#DCE5FF",
    },
    {
        id: "icons",
        title: "Pixel icon set, 480 icons",
        meta: "SVG, 12 MB, opened yesterday",
        bg: "#F8FAFC",
    },
    {
        id: "monsoon",
        title: "Monsoon illustration pack",
        meta: "SVG, 86 MB, opened 21 December",
        bg: "#1E3CFF",
    },
];

const waitingReviews = [
    {
        id: "dokan-review",
        title: "Dokan storefront template",
        bg: "#DCE5FF",
    },
    {
        id: "handbook-review",
        title: "Freelance pricing handbook",
        bg: "#FAD2C4",
    },
];

export default function BuyerOverviewContent() {
    return (
        <div className="mx-auto max-w-6xl space-y-6">
            {/* Page Title Row */}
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

            {/* 4-Column Stat Strip */}
            <div className="grid grid-cols-1 divide-y divide-[#E2E8F0] border border-[#E2E8F0] bg-white sm:grid-cols-2 sm:divide-x sm:divide-y-0 xl:grid-cols-4">
                <div className="p-5">
                    <p className="text-[12.5px] text-[#475569]">Total purchases</p>
                    <p className="mt-1.5 text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                        5
                    </p>
                    <p className="mt-1 text-[12px] text-[#64748B]">Paid orders</p>
                </div>
                <div className="p-5">
                    <p className="text-[12.5px] text-[#475569]">Total amount spent</p>
                    <p className="mt-1.5 text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                        ৳6,750
                    </p>
                </div>
                <div className="p-5 xl:border-t-0">
                    <p className="text-[12.5px] text-[#475569]">Downloadable products</p>
                    <p className="mt-1.5 text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                        6
                    </p>
                </div>
                <div className="p-5">
                    <p className="text-[12.5px] text-[#475569]">Reviews written</p>
                    <p className="mt-1.5 text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                        4
                    </p>
                    <p className="mt-1 text-[12px] text-[#64748B]">2 products to review</p>
                </div>
            </div>

            {/* Recent Purchases Table */}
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
                            {recentPurchases.map((order) => (
                                <tr key={order.orderId} className="hover:bg-[#F8FAFC]">
                                    <td className="px-4 py-3.5 font-semibold text-[#0D1025]">
                                        {order.orderId}
                                    </td>
                                    <td className="px-4 py-3.5 text-[#1E293B]">
                                        {order.product}
                                    </td>
                                    <td className="px-4 py-3.5 text-[#475569]">
                                        {order.date}
                                    </td>
                                    <td className="px-4 py-3.5 font-medium text-[#0D1025]">
                                        {order.total}
                                    </td>
                                    <td className="px-4 py-3.5">
                                        {order.status === "Paid" ? (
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
                </div>
            </section>

            {/* Bottom 2 Columns */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Recent Downloads */}
                <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6 lg:col-span-7">
                    <h2 className="text-[17px] font-semibold text-[#0D1025]">
                        Recent downloads
                    </h2>

                    <div className="mt-4 divide-y divide-[#E2E8F0]">
                        {recentDownloads.map((item) => (
                            <div
                                key={item.id}
                                className="flex flex-wrap items-center justify-between gap-4 py-3.5 first:pt-1 last:pb-1"
                            >
                                <div className="flex items-center gap-3.5">
                                    <div
                                        className="h-11 w-14 shrink-0 border border-[#E2E8F0]"
                                        style={{ backgroundColor: item.bg }}
                                    />
                                    <div>
                                        <p className="text-[13.5px] font-semibold text-[#0D1025]">
                                            {item.title}
                                        </p>
                                        <p className="mt-0.5 text-[12px] text-[#64748B]">
                                            {item.meta}
                                        </p>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    className={cn(
                                        buttonVariants({ variant: "outline", size: "sm" }),
                                        "h-9 rounded-none border-[#0D1025] px-4 text-[12.5px] font-medium text-[#0D1025] hover:bg-[#0D1025] hover:text-white"
                                    )}
                                >
                                    Download
                                </button>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Waiting for your review */}
                <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6 lg:col-span-5">
                    <h2 className="text-[17px] font-semibold text-[#0D1025]">
                        Waiting for your review
                    </h2>
                    <p className="mt-1 text-[12.5px] text-[#64748B]">
                        Your review helps other buyers decide.
                    </p>

                    <div className="mt-4 divide-y divide-[#E2E8F0]">
                        {waitingReviews.map((item) => (
                            <div
                                key={item.id}
                                className="flex items-center justify-between gap-3 py-3.5 first:pt-1 last:pb-1"
                            >
                                <div className="flex min-w-0 items-center gap-3">
                                    <div
                                        className="h-10 w-12 shrink-0 border border-[#E2E8F0]"
                                        style={{ backgroundColor: item.bg }}
                                    />
                                    <p className="truncate text-[13.5px] font-semibold text-[#0D1025]">
                                        {item.title}
                                    </p>
                                </div>

                                <Link
                                    href="/buyer/reviews"
                                    className="shrink-0 text-[12.5px] font-medium text-[#0D1025] underline underline-offset-4 hover:text-[#1E3CFF]"
                                >
                                    Write a review
                                </Link>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}

