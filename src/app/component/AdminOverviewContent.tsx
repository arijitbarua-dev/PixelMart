"use client";

import Link from "next/link";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const monthlyRevenue = [28, 32, 36, 41, 46, 51, 56, 62, 68, 77, 88, 105];
const monthlyOrders = [215, 248, 282, 315, 348, 385, 420, 465, 515, 575, 655, 791];
const newRegistrations = [145, 162, 180, 198, 215, 232, 248, 266, 286, 308, 330, 359];

const productsByCategory = [
    { label: "Website templates", count: 148 },
    { label: "UI kits", count: 121 },
    { label: "Source code", count: 104 },
    { label: "Graphics", count: 96 },
    { label: "Illustrations", count: 62 },
    { label: "E-books", count: 47 },
    { label: "Presentations", count: 34 },
];

export default function AdminOverviewContent() {
    return (
        <div className="mx-auto max-w-6xl space-y-6">
            {/* Header Row */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                    Overview
                </h1>
                <Link
                    href="/admin/products"
                    className={cn(
                        buttonVariants({ size: "default" }),
                        "h-10 rounded-none bg-[#1E3CFF] px-5 text-[13.5px] font-medium text-white hover:bg-[#1630D9]"
                    )}
                    style={{
                        clipPath:
                            "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))",
                    }}
                >
                    Review pending products
                </Link>
            </div>

            {/* Primary 3-Column KPI Strip */}
            <div className="grid grid-cols-1 divide-y divide-[#E2E8F0] border border-[#E2E8F0] bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
                <div className="bg-[#1E3CFF] p-6 text-white">
                    <p className="text-[12.5px] text-white/85">Verified gross revenue</p>
                    <p className="mt-2 text-[28px] font-bold tracking-[-0.02em]">
                        ৳6,940,000
                    </p>
                    <p className="mt-1.5 text-[12px] text-white/80">Paid orders only</p>
                </div>

                <div className="p-6">
                    <p className="text-[12.5px] text-[#475569]">Total orders</p>
                    <p className="mt-2 text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                        5,218
                    </p>
                </div>

                <div className="p-6">
                    <p className="text-[12.5px] text-[#475569]">Pending approvals</p>
                    <p className="mt-2 text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                        14
                    </p>
                    <p className="mt-1.5 text-[12px] text-[#64748B]">
                        Products waiting for review
                    </p>
                </div>
            </div>

            {/* Secondary 4-Column Platform Stats */}
            <div className="grid grid-cols-2 divide-y divide-[#E2E8F0] border border-[#E2E8F0] bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0">
                <div className="p-5">
                    <p className="text-[12.5px] text-[#475569]">Total users</p>
                    <p className="mt-1.5 text-[24px] font-bold text-[#0D1025]">3,842</p>
                </div>
                <div className="border-l border-[#E2E8F0] p-5 sm:border-l-0">
                    <p className="text-[12.5px] text-[#475569]">Buyers</p>
                    <p className="mt-1.5 text-[24px] font-bold text-[#0D1025]">3,757</p>
                </div>
                <div className="p-5">
                    <p className="text-[12.5px] text-[#475569]">Sellers</p>
                    <p className="mt-1.5 text-[24px] font-bold text-[#0D1025]">84</p>
                </div>
                <div className="border-l border-[#E2E8F0] p-5 sm:border-l-0">
                    <p className="text-[12.5px] text-[#475569]">Total products</p>
                    <p className="mt-1.5 text-[24px] font-bold text-[#0D1025]">612</p>
                </div>
            </div>

            {/* 2x2 Charts Grid */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {/* Monthly Revenue */}
                <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                    <h2 className="text-[16px] font-semibold text-[#0D1025]">
                        Monthly revenue
                    </h2>
                    <div className="mt-6 flex h-52 items-end gap-2 border-b border-[#E2E8F0] pb-2">
                        {monthlyRevenue.map((val, i) => {
                            const heightPct = Math.round((val / 120) * 100);
                            const isLast = i === monthlyRevenue.length - 1;
                            return (
                                <div key={months[i]} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                                    {isLast && (
                                        <span className="text-[11px] font-semibold text-[#0D1025]">
                                            1.05M
                                        </span>
                                    )}
                                    <div
                                        className="w-full bg-[#1E3CFF]"
                                        style={{ height: `${heightPct}%` }}
                                    />
                                </div>
                            );
                        })}
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2 text-[11px] text-[#64748B]">
                        {months.map((m) => (
                            <span key={m} className="flex-1 text-center">
                                {m}
                            </span>
                        ))}
                    </div>
                </section>

                {/* Monthly Orders */}
                <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                    <h2 className="text-[16px] font-semibold text-[#0D1025]">
                        Monthly orders
                    </h2>
                    <div className="mt-6 flex h-52 items-end gap-2 border-b border-[#E2E8F0] pb-2">
                        {monthlyOrders.map((val, i) => {
                            const heightPct = Math.round((val / 850) * 100);
                            const isLast = i === monthlyOrders.length - 1;
                            return (
                                <div key={months[i]} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                                    {isLast && (
                                        <span className="text-[11px] font-semibold text-[#0D1025]">
                                            791
                                        </span>
                                    )}
                                    <div
                                        className="w-full bg-[#1E3CFF]"
                                        style={{ height: `${heightPct}%` }}
                                    />
                                </div>
                            );
                        })}
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2 text-[11px] text-[#64748B]">
                        {months.map((m) => (
                            <span key={m} className="flex-1 text-center">
                                {m}
                            </span>
                        ))}
                    </div>
                </section>

                {/* New Registrations */}
                <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                    <h2 className="text-[16px] font-semibold text-[#0D1025]">
                        New registrations
                    </h2>
                    <div className="mt-6 flex h-52 items-end gap-2 border-b border-[#E2E8F0] pb-2">
                        {newRegistrations.map((val, i) => {
                            const heightPct = Math.round((val / 400) * 100);
                            const isLast = i === newRegistrations.length - 1;
                            return (
                                <div key={months[i]} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                                    {isLast && (
                                        <span className="text-[11px] font-semibold text-[#0D1025]">
                                            359
                                        </span>
                                    )}
                                    <div
                                        className="w-full bg-[#1E3CFF]"
                                        style={{ height: `${heightPct}%` }}
                                    />
                                </div>
                            );
                        })}
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2 text-[11px] text-[#64748B]">
                        {months.map((m) => (
                            <span key={m} className="flex-1 text-center">
                                {m}
                            </span>
                        ))}
                    </div>
                </section>

                {/* Products by Category */}
                <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                    <h2 className="text-[16px] font-semibold text-[#0D1025]">
                        Products by category
                    </h2>
                    <div className="mt-6 space-y-3.5">
                        {productsByCategory.map((cat) => {
                            const widthPct = Math.round((cat.count / 160) * 100);
                            return (
                                <div key={cat.label} className="flex items-center gap-3 text-[12.5px]">
                                    <span className="w-32 shrink-0 truncate text-[#475569]">
                                        {cat.label}
                                    </span>
                                    <div className="flex flex-1 items-center gap-2">
                                        <div
                                            className="h-3.5 bg-[#1E3CFF]"
                                            style={{ width: `${widthPct}%` }}
                                        />
                                        <span className="font-semibold text-[#0D1025]">
                                            {cat.count}
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>
            </div>
        </div>
    );
}

