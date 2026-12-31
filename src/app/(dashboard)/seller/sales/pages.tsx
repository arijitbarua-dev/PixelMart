"use client";

import { useEffect, useState } from "react";
import {
    getSellerSalesAction,
    type SellerSaleItem,
} from "@/lib/actions/seller.actions";

export default function SellerSales() {
    const [items, setItems] = useState<SellerSaleItem[]>([]);
    const [query, setQuery] = useState("");
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;
        getSellerSalesAction({
            search: query,
            from: fromDate,
            to: toDate,
            page,
        })
            .then((res) => {
                if (active) setItems(res.items);
            })
            .catch((err) => {
                if (active) setError(err instanceof Error ? err.message : "Failed to load sales");
            })
            .finally(() => {
                if (active) setLoading(false);
            });
        return () => {
            active = false;
        };
    }, [query, fromDate, toDate, page]);

    const totals = items.reduce(
        (acc, row) => ({
            qty: acc.qty + row.quantity,
            gross: acc.gross + row.grossSale,
            commission: acc.commission + row.commission,
            net: acc.net + row.netEarnings,
        }),
        { qty: 0, gross: 0, commission: 0, net: 0 }
    );

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                Sales
            </h1>

            {error && (
                <div className="border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-[13px] text-[#B91C1C]">
                    {error}
                </div>
            )}

            <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                    <div className="md:col-span-6">
                        <label className="block text-[12.5px] font-medium text-[#0D1025]">
                            Search sales
                        </label>
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => {
                                setPage(1);
                                setQuery(e.target.value);
                            }}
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
                            onChange={(e) => {
                                setPage(1);
                                setFromDate(e.target.value);
                            }}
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
                            onChange={(e) => {
                                setPage(1);
                                setToDate(e.target.value);
                            }}
                            className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                        />
                    </div>
                </div>

                <div className="mt-5 overflow-x-auto">
                    {loading ? (
                        <div className="h-40 animate-pulse bg-slate-50" />
                    ) : items.length === 0 ? (
                        <p className="py-8 text-[13.5px] text-[#64748B]">
                            No paid sales found.
                        </p>
                    ) : (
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
                                {items.map((row, idx) => (
                                    <tr key={`${row.orderId}-${idx}`} className="hover:bg-[#F8FAFC]">
                                        <td className="px-4 py-3.5 font-semibold text-[#0D1025]">
                                            {row.orderId}
                                        </td>
                                        <td className="px-4 py-3.5 text-[#1E293B]">
                                            {row.product}
                                        </td>
                                        <td className="px-4 py-3.5 text-[#475569]">
                                            {new Date(row.purchaseDate).toLocaleDateString()}
                                        </td>
                                        <td className="px-4 py-3.5 text-right text-[#1E293B]">
                                            {row.quantity}
                                        </td>
                                        <td className="px-4 py-3.5 text-right text-[#1E293B]">
                                            ৳{row.grossSale.toLocaleString()}
                                        </td>
                                        <td className="px-4 py-3.5 text-right text-[#475569]">
                                            ৳{row.commission.toLocaleString()}
                                        </td>
                                        <td className="px-4 py-3.5 text-right font-semibold text-[#0D1025]">
                                            ৳{row.netEarnings.toLocaleString()}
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
                    )}
                </div>

                <p className="mt-4 text-[12px] text-[#64748B]">
                    Only successfully paid orders are counted.
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-4 text-[12.5px] text-[#64748B]">
                    <span>Page {page}</span>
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
                            onClick={() => setPage((p) => p + 1)}
                            className="border border-[#E2E8F0] px-3 py-1.5 text-[#0D1025]"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}
