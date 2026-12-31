"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "cn";
import {
    getSellerOverviewAction,
    type SellerOverviewData,
} from "@/lib/actions/seller.actions";
import { buttonVariants } from "@/components/ui/button";

export default function SellerOverviewContent() {
    const [data, setData] = useState<SellerOverviewData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        getSellerOverviewAction()
            .then(setData)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return (
            <div className="mx-auto max-w-6xl space-y-6">
                <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                    Overview
                </h1>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <div className="h-32 animate-pulse bg-white" />
                    <div className="h-32 animate-pulse bg-white" />
                    <div className="h-32 animate-pulse bg-white" />
                </div>
            </div>
        );
    }

    if (error || !data) {
        return (
            <div className="mx-auto max-w-6xl space-y-4">
                <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                    Overview
                </h1>
                <div className="border border-[#FECACA] bg-[#FEF2F2] p-4 text-[13.5px] text-[#B91C1C]">
                    {error || "Failed to load seller overview."}
                </div>
            </div>
        );
    }

    const maxEarnings = Math.max(
        1,
        ...data.monthlyCharts.map((m) => m.netEarnings)
    );
    const maxSales = Math.max(1, ...data.monthlyCharts.map((m) => m.sales));

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            {/* Header Row */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                    Overview
                </h1>
                <Link
                    href="/seller/add-product"
                    className={cn(
                        buttonVariants({ size: "default" }),
                        "h-10 rounded-none bg-[#1E3CFF] px-5 text-[13.5px] font-medium text-white hover:bg-[#1630D9]"
                    )}
                    style={{
                        clipPath:
                            "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))",
                    }}
                >
                    Add Product
                </Link>
            </div>

            {/* Primary 3-Column KPI Strip */}
            <div className="grid grid-cols-1 divide-y divide-[#E2E8F0] border border-[#E2E8F0] bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
                <div className="bg-[#1E3CFF] p-6 text-white">
                    <p className="text-[12.5px] text-white/85">Estimated earnings</p>
                    <p className="mt-2 text-[28px] font-bold tracking-[-0.02em]">
                        ৳{data.estimatedEarnings.toLocaleString()}
                    </p>
                    <p className="mt-1.5 text-[12px] text-white/80">
                        After 10% commission
                    </p>
                </div>

                <div className="p-6">
                    <p className="text-[12.5px] text-[#475569]">Total sales</p>
                    <p className="mt-2 text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                        {data.totalSales.toLocaleString()}
                    </p>
                    <p className="mt-1.5 text-[12px] text-[#64748B]">
                        Paid orders only
                    </p>
                </div>

                <div className="p-6">
                    <p className="text-[12.5px] text-[#475569]">Average product rating</p>
                    <p className="mt-2 text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                        {data.averageRating}
                    </p>
                    <p className="mt-1.5 text-[12px] text-[#64748B]">
                        From {data.totalReviews} reviews
                    </p>
                </div>
            </div>

            {/* Secondary 4-Column Product Counts */}
            <div className="grid grid-cols-2 divide-y divide-[#E2E8F0] border border-[#E2E8F0] bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0">
                <div className="p-5">
                    <p className="text-[12.5px] text-[#475569]">Total products</p>
                    <p className="mt-1.5 text-[24px] font-bold text-[#0D1025]">
                        {data.totalProducts}
                    </p>
                </div>
                <div className="border-l border-[#E2E8F0] p-5 sm:border-l-0">
                    <p className="text-[12.5px] text-[#475569]">Approved</p>
                    <p className="mt-1.5 text-[24px] font-bold text-[#0D1025]">
                        {data.approvedProducts}
                    </p>
                </div>
                <div className="p-5">
                    <p className="text-[12.5px] text-[#475569]">Pending</p>
                    <p className="mt-1.5 text-[24px] font-bold text-[#0D1025]">
                        {data.pendingProducts}
                    </p>
                </div>
                <div className="border-l border-[#E2E8F0] p-5 sm:border-l-0">
                    <p className="text-[12.5px] text-[#475569]">Rejected</p>
                    <p className="mt-1.5 text-[24px] font-bold text-[#0D1025]">
                        {data.rejectedProducts}
                    </p>
                </div>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                    <h2 className="text-[16px] font-semibold text-[#0D1025]">
                        Monthly earnings
                    </h2>
                    <div className="mt-6 flex h-52 items-end gap-2 border-b border-[#E2E8F0] pb-2">
                        {data.monthlyCharts.map((m) => {
                            const heightPct = m.netEarnings > 0
                                ? Math.max(4, Math.round((m.netEarnings / maxEarnings) * 100))
                                : 0;
                            return (
                                <div
                                    key={m.month}
                                    title={`${m.month}: ৳${m.netEarnings.toLocaleString()}`}
                                    className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
                                >
                                    <div
                                        className="w-full bg-[#1E3CFF]"
                                        style={{ height: `${heightPct}%` }}
                                    />
                                </div>
                            );
                        })}
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2 text-[11px] text-[#64748B]">
                        {data.monthlyCharts.map((m) => (
                            <span key={m.month} className="flex-1 text-center">
                                {m.month}
                            </span>
                        ))}
                    </div>
                </section>

                <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                    <h2 className="text-[16px] font-semibold text-[#0D1025]">
                        Monthly sales
                    </h2>
                    <div className="mt-6 flex h-52 items-end gap-2 border-b border-[#E2E8F0] pb-2">
                        {data.monthlyCharts.map((m) => {
                            const heightPct = m.sales > 0
                                ? Math.max(4, Math.round((m.sales / maxSales) * 100))
                                : 0;
                            return (
                                <div
                                    key={m.month}
                                    title={`${m.month}: ${m.sales} sales`}
                                    className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
                                >
                                    <div
                                        className="w-full bg-[#1E3CFF]"
                                        style={{ height: `${heightPct}%` }}
                                    />
                                </div>
                            );
                        })}
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2 text-[11px] text-[#64748B]">
                        {data.monthlyCharts.map((m) => (
                            <span key={m.month} className="flex-1 text-center">
                                {m.month}
                            </span>
                        ))}
                    </div>
                </section>
            </div>

            {/* Best-selling Products */}
            <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                <div className="flex items-center justify-between gap-4">
                    <h2 className="text-[17px] font-semibold text-[#0D1025]">
                        Best-selling products
                    </h2>
                    <Link
                        href="/seller/products"
                        className="text-[13px] font-medium text-[#0D1025] underline underline-offset-4 hover:text-[#1E3CFF]"
                    >
                        See all products
                    </Link>
                </div>

                <div className="mt-4 overflow-x-auto">
                    {data.bestSellingProducts.length === 0 ? (
                        <p className="py-6 text-[13.5px] text-[#64748B]">
                            No paid sales recorded yet.
                        </p>
                    ) : (
                        <table className="w-full min-w-[540px] text-left text-[13px]">
                            <thead>
                                <tr className="bg-[#F8FAFC] text-[12px] font-medium text-[#64748B]">
                                    <th className="px-4 py-3">Product</th>
                                    <th className="px-4 py-3">Price</th>
                                    <th className="px-4 py-3">Sold</th>
                                    <th className="px-4 py-3">Net earnings</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0]">
                                {data.bestSellingProducts.map((item) => (
                                    <tr key={item.productId} className="hover:bg-[#F8FAFC]">
                                        <td className="px-4 py-3.5 font-semibold text-[#0D1025]">
                                            {item.title}
                                        </td>
                                        <td className="px-4 py-3.5 text-[#1E293B]">
                                            ৳{item.price.toLocaleString()}
                                        </td>
                                        <td className="px-4 py-3.5 text-[#1E293B]">
                                            {item.sold}
                                        </td>
                                        <td className="px-4 py-3.5 font-medium text-[#0D1025]">
                                            ৳{item.netEarnings.toLocaleString()}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </section>
        </div>
    );
}
