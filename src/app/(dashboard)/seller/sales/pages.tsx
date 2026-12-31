"use client";

import { useMemo, useState } from "react";

const salesRows = [
    { orderId: "PM-10482", product: "Dokan storefront template", date: "28 Dec 2026", qty: 1, gross: 1900, commission: 190, net: 1710 },
    { orderId: "PM-10479", product: "Freelance pricing handbook", date: "28 Dec 2026", qty: 1, gross: 450, commission: 45, net: 405 },
    { orderId: "PM-10466", product: "Folio portfolio template", date: "27 Dec 2026", qty: 1, gross: 1800, commission: 180, net: 1620 },
    { orderId: "PM-10458", product: "Dokan storefront template", date: "27 Dec 2026", qty: 1, gross: 1900, commission: 190, net: 1710 },
    { orderId: "PM-10441", product: "Freelance pricing handbook", date: "26 Dec 2026", qty: 1, gross: 450, commission: 45, net: 405 },
    { orderId: "PM-10437", product: "Dokan storefront template", date: "26 Dec 2026", qty: 1, gross: 1900, commission: 190, net: 1710 },
    { orderId: "PM-10420", product: "Freelance pricing handbook", date: "25 Dec 2026", qty: 1, gross: 450, commission: 45, net: 405 },
    { orderId: "PM-10412", product: "Dokan storefront template", date: "24 Dec 2026", qty: 1, gross: 1900, commission: 190, net: 1710 },
];

export default function SellerSales() {
    const [query, setQuery] = useState("");
    const [fromDate, setFromDate] = useState("2026-12-01");
    const [toDate, setToDate] = useState("2026-12-31");

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return salesRows;
        return salesRows.filter(
            (r) =>
                r.orderId.toLowerCase().includes(q) ||
                r.product.toLowerCase().includes(q)
        );
    }, [query]);

    const totals = filtered.reduce(
        (acc, row) => ({
            qty: acc.qty + row.qty,
            gross: acc.gross + row.gross,
            commission: acc.commission + row.commission,
            net: acc.net + row.net,
        }),
        { qty: 0, gross: 0, commission: 0, net: 0 }
    );

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                Sales
            </h1>

            <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                {/* Filter Bar */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                    <div className="md:col-span-6">
                        <label className="block text-[12.5px] font-medium text-[#0D1025]">
                            Search sales
                        </label>
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Order ID or product"
                            className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] placeholder:text-[#94A3B8] focus:border-[#1E3CFF] focus:outline-none"
                        />
                    </div>

                    <div className="md:col-span-3">
                        <label className="block text-[12.5px] font-medium text-[#0D1025]">
                            From
                        </label>
                        <input
                            type="date"
                            value={fromDate}
                            onChange={(e) => setFromDate(e.target.value)}
                            className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                        />
                    </div>

                    <div className="md:col-span-3">
                        <label className="block text-[12.5px] font-medium text-[#0D1025]">
                            To
                        </label>
                        <input
                            type="date"
                            value={toDate}
                            onChange={(e) => setToDate(e.target.value)}
                            className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                        />
                    </div>
                </div>

                {/* Sales Table */}
                <div className="mt-5 overflow-x-auto">
                    <table className="w-full min-w-[680px] text-left text-[13px]">
                        <thead>
                            <tr className="bg-[#F8FAFC] text-[12px] font-medium text-[#64748B]">
                                <th className="px-4 py-3">Order ID</th>
                                <th className="px-4 py-3">Product</th>
                                <th className="px-4 py-3">Purchase date</th>
                                <th className="px-4 py-3 text-right">Quantity</th>
                                <th className="px-4 py-3 text-right">Gross sale</th>
                                <th className="px-4 py-3 text-right">Commission</th>
                                <th className="px-4 py-3 text-right">Net earnings</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0]">
                            {filtered.map((row) => (
                                <tr key={row.orderId} className="hover:bg-[#F8FAFC]">
                                    <td className="px-4 py-3.5 font-semibold text-[#0D1025]">
                                        {row.orderId}
                                    </td>
                                    <td className="px-4 py-3.5 text-[#1E293B]">{row.product}</td>
                                    <td className="px-4 py-3.5 text-[#475569]">{row.date}</td>
                                    <td className="px-4 py-3.5 text-right text-[#1E293B]">{row.qty}</td>
                                    <td className="px-4 py-3.5 text-right text-[#1E293B]">
                                        ৳{row.gross.toLocaleString()}
                                    </td>
                                    <td className="px-4 py-3.5 text-right text-[#475569]">
                                        ৳{row.commission.toLocaleString()}
                                    </td>
                                    <td className="px-4 py-3.5 text-right font-semibold text-[#0D1025]">
                                        ৳{row.net.toLocaleString()}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                        <tfoot>
                            <tr className="border-t-2 border-[#0D1025] font-semibold text-[#0D1025]">
                                <td className="px-4 py-3.5" colSpan={3}>
                                    This page
                                </td>
                                <td className="px-4 py-3.5 text-right">{totals.qty}</td>
                                <td className="px-4 py-3.5 text-right">
                                    ৳{totals.gross.toLocaleString()}
                                </td>
                                <td className="px-4 py-3.5 text-right">
                                    ৳{totals.commission.toLocaleString()}
                                </td>
                                <td className="px-4 py-3.5 text-right">
                                    ৳{totals.net.toLocaleString()}
                                </td>
                            </tr>
                        </tfoot>
                    </table>
                </div>

                <p className="mt-4 text-[12px] text-[#64748B]">
                    Only successfully paid orders are counted.
                </p>

                {/* Pagination */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-4 text-[12.5px] text-[#64748B]">
                    <span>Showing 1 to {filtered.length} of 156 sales in December</span>
                    <div className="flex items-center gap-1.5">
                        <button type="button" className="border border-[#E2E8F0] px-3 py-1.5 text-[#94A3B8]">
                            Previous
                        </button>
                        <button type="button" className="bg-[#0D1025] px-3 py-1.5 font-semibold text-white">
                            1
                        </button>
                        <button type="button" className="border border-[#E2E8F0] px-3 py-1.5 text-[#0D1025]">
                            2
                        </button>
                        <button type="button" className="border border-[#E2E8F0] px-3 py-1.5 text-[#0D1025]">
                            3
                        </button>
                        <span className="px-1.5">...</span>
                        <button type="button" className="border border-[#E2E8F0] px-3 py-1.5 text-[#0D1025]">
                            20
                        </button>
                        <button type="button" className="border border-[#E2E8F0] px-3 py-1.5 text-[#0D1025]">
                            Next
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}
