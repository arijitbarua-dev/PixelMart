"use client";

import Link from "next/link";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const monthlyEarnings = [48, 56, 65, 74, 82, 92, 102, 112, 120, 140, 158, 193];
const monthlySales = [42, 50, 58, 66, 73, 82, 88, 96, 102, 118, 132, 158];

const bestSelling = [
    {
        id: "dokan-storefront",
        title: "Dokan storefront template",
        category: "Website templates",
        price: "৳1,900",
        sold: 342,
        netEarnings: "৳584,820",
        rating: "4.8",
        bg: "#DCE5FF",
    },
    {
        id: "freelance-handbook",
        title: "Freelance pricing handbook",
        category: "E-books",
        price: "৳450",
        sold: 287,
        netEarnings: "৳116,235",
        rating: "4.8",
        bg: "#FAD2C4",
    },
    {
        id: "folio-portfolio",
        title: "Folio portfolio template",
        category: "Website templates",
        price: "৳1,800",
        sold: 64,
        netEarnings: "৳103,680",
        rating: "4.5",
        bg: "#C7BDFF",
    },
];

export default function SellerOverviewContent() {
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
                    <p className="text-[12.5px] text-white/85">Estimated earnings, 2026</p>
                    <p className="mt-2 text-[28px] font-bold tracking-[-0.02em]">
                        ৳1,287,900
                    </p>
                    <p className="mt-1.5 text-[12px] text-white/80">
                        After 10% commission
                    </p>
                </div>

                <div className="p-6">
                    <p className="text-[12.5px] text-[#475569]">Total sales</p>
                    <p className="mt-2 text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                        1,064
                    </p>
                    <p className="mt-1.5 text-[12px] text-[#64748B]">
                        Products sold in 2026
                    </p>
                </div>

                <div className="p-6">
                    <p className="text-[12.5px] text-[#475569]">Average product rating</p>
                    <p className="mt-2 text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                        4.7
                    </p>
                    <p className="mt-1.5 text-[12px] text-[#64748B]">
                        From 412 reviews
                    </p>
                </div>
            </div>

            {/* Secondary 4-Column Product Counts */}
            <div className="grid grid-cols-2 divide-y divide-[#E2E8F0] border border-[#E2E8F0] bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0">
                <div className="p-5">
                    <p className="text-[12.5px] text-[#475569]">Total products</p>
                    <p className="mt-1.5 text-[24px] font-bold text-[#0D1025]">29</p>
                </div>
                <div className="border-l border-[#E2E8F0] p-5 sm:border-l-0">
                    <p className="text-[12.5px] text-[#475569]">Approved</p>
                    <p className="mt-1.5 text-[24px] font-bold text-[#0D1025]">24</p>
                </div>
                <div className="p-5">
                    <p className="text-[12.5px] text-[#475569]">Pending</p>
                    <p className="mt-1.5 text-[24px] font-bold text-[#0D1025]">3</p>
                </div>
                <div className="border-l border-[#E2E8F0] p-5 sm:border-l-0">
                    <p className="text-[12.5px] text-[#475569]">Rejected</p>
                    <p className="mt-1.5 text-[24px] font-bold text-[#0D1025]">2</p>
                </div>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {/* Monthly Earnings */}
                <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                    <h2 className="text-[16px] font-semibold text-[#0D1025]">
                        Monthly earnings
                    </h2>
                    <div className="mt-6 flex h-52 items-end gap-2 border-b border-[#E2E8F0] pb-2">
                        {monthlyEarnings.map((val, i) => {
                            const heightPct = Math.round((val / 200) * 100);
                            const isLast = i === monthlyEarnings.length - 1;
                            return (
                                <div key={months[i]} className="flex flex-1 flex-col items-center justify-end gap-1.5 h-full">
                                    {isLast && (
                                        <span className="text-[11px] font-semibold text-[#0D1025]">
                                            193K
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

                {/* Monthly Sales */}
                <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                    <h2 className="text-[16px] font-semibold text-[#0D1025]">
                        Monthly sales
                    </h2>
                    <div className="mt-6 flex h-52 items-end gap-2 border-b border-[#E2E8F0] pb-2">
                        {monthlySales.map((val, i) => {
                            const heightPct = Math.round((val / 200) * 100);
                            const isLast = i === monthlySales.length - 1;
                            return (
                                <div key={months[i]} className="flex flex-1 flex-col items-center justify-end gap-1.5 h-full">
                                    {isLast && (
                                        <span className="text-[11px] font-semibold text-[#0D1025]">
                                            158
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
                    <table className="w-full min-w-[580px] text-left text-[13px]">
                        <thead>
                            <tr className="bg-[#F8FAFC] text-[12px] font-medium text-[#64748B]">
                                <th className="px-4 py-3">Product</th>
                                <th className="px-4 py-3">Price</th>
                                <th className="px-4 py-3">Sold</th>
                                <th className="px-4 py-3">Net earnings</th>
                                <th className="px-4 py-3">Rating</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0]">
                            {bestSelling.map((item) => (
                                <tr key={item.id} className="hover:bg-[#F8FAFC]">
                                    <td className="px-4 py-3.5">
                                        <div className="flex items-center gap-3">
                                            <div
                                                className="h-10 w-14 shrink-0 border border-[#E2E8F0]"
                                                style={{ backgroundColor: item.bg }}
                                            />
                                            <div>
                                                <p className="font-semibold text-[#0D1025]">
                                                    {item.title}
                                                </p>
                                                <p className="text-[11.5px] text-[#64748B]">
                                                    {item.category}
                                                </p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3.5 text-[#1E293B]">{item.price}</td>
                                    <td className="px-4 py-3.5 text-[#1E293B]">{item.sold}</td>
                                    <td className="px-4 py-3.5 font-medium text-[#0D1025]">
                                        {item.netEarnings}
                                    </td>
                                    <td className="px-4 py-3.5 font-medium text-[#0D1025]">
                                        {item.rating}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
}

