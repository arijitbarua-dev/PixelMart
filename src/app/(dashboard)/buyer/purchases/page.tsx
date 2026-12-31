"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Clock, X } from "lucide-react";
import {
    getBuyerPurchasesAction,
    type BuyerOrderItem,
} from "@/lib/actions/buyer.actions";

export default function BuyerPurchasesPage() {
    const [orders, setOrders] = useState<BuyerOrderItem[]>([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [paymentStatus, setPaymentStatus] = useState("All");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;
        getBuyerPurchasesAction({ search, paymentStatus, page })
            .then((res) => {
                if (!active) return;
                setOrders(res.items);
                setTotal(res.total);
                setError("");
            })
            .catch((err) => {
                if (active) setError(err instanceof Error ? err.message : "Failed to load purchases");
            })
            .finally(() => {
                if (active) setLoading(false);
            });
        return () => {
            active = false;
        };
    }, [search, paymentStatus, page]);

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                My Purchases
            </h1>

            {error && (
                <div className="border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-[13px] text-[#B91C1C]">
                    {error}
                </div>
            )}

            <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                    <div className="md:col-span-9">
                        <label className="block text-[12.5px] font-medium text-[#0D1025]">
                            Search your orders
                        </label>
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => {
                                setPage(1);
                                setSearch(e.target.value);
                            }}
                            placeholder="Order ID or product"
                            className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] placeholder:text-[#94A3B8] focus:border-[#1E3CFF] focus:outline-none"
                        />
                    </div>
                    <div className="md:col-span-3">
                        <label className="block text-[12.5px] font-medium text-[#0D1025]">
                            Payment status
                        </label>
                        <select
                            value={paymentStatus}
                            onChange={(e) => {
                                setPage(1);
                                setPaymentStatus(e.target.value);
                            }}
                            className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                        >
                            <option value="All">All</option>
                            <option value="paid">Paid</option>
                            <option value="failed">Failed</option>
                            <option value="pending">Pending</option>
                        </select>
                    </div>
                </div>

                <div className="mt-5 overflow-x-auto">
                    {loading ? (
                        <div className="h-40 animate-pulse bg-slate-50" />
                    ) : orders.length === 0 ? (
                        <p className="py-8 text-[13.5px] text-[#64748B]">
                            No orders found.
                        </p>
                    ) : (
                        <table className="w-full min-w-[740px] text-left text-[13px]">
                            <thead>
                                <tr className="bg-[#F8FAFC] text-[12px] font-medium text-[#64748B]">
                                    <th className="px-4 py-3">Order ID</th>
                                    <th className="px-4 py-3">Purchase date</th>
                                    <th className="px-4 py-3">Products</th>
                                    <th className="px-4 py-3 text-right">Total</th>
                                    <th className="px-4 py-3">Payment status</th>
                                    <th className="px-4 py-3">Order status</th>
                                    <th className="px-4 py-3" />
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0]">
                                {orders.map((order) => (
                                    <tr key={order._id} className="hover:bg-[#F8FAFC]">
                                        <td className="px-4 py-3.5 font-semibold text-[#0D1025]">
                                            {order.orderCode || order._id}
                                        </td>
                                        <td className="px-4 py-3.5 text-[#475569]">
                                            {new Date(order.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-4 py-3.5 text-[#1E293B]">
                                            {(order.items || []).map((i) => i.title).join(", ") || "—"}
                                        </td>
                                        <td className="px-4 py-3.5 text-right font-medium text-[#0D1025]">
                                            ৳{order.totalAmount.toLocaleString()}
                                        </td>
                                        <td className="px-4 py-3.5">
                                            {order.paymentStatus === "paid" && (
                                                <span className="inline-flex items-center gap-1 bg-[#DCFCE7] px-2.5 py-1 text-[11.5px] font-semibold text-[#166534]">
                                                    <Check className="size-3" />
                                                    Paid
                                                </span>
                                            )}
                                            {order.paymentStatus === "failed" && (
                                                <span className="inline-flex items-center gap-1 bg-[#FEE2E2] px-2.5 py-1 text-[11.5px] font-semibold text-[#B91C1C]">
                                                    <X className="size-3" />
                                                    Failed
                                                </span>
                                            )}
                                            {order.paymentStatus === "pending" && (
                                                <span className="inline-flex items-center gap-1 bg-[#FEF3C7] px-2.5 py-1 text-[11.5px] font-semibold text-[#92400E]">
                                                    <Clock className="size-3" />
                                                    Pending
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-4 py-3.5">
                                            {order.status === "completed" ? (
                                                <span className="inline-flex items-center gap-1 bg-[#DCFCE7] px-2.5 py-1 text-[11.5px] font-semibold text-[#166534]">
                                                    <Check className="size-3" />
                                                    Completed
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1 bg-[#E2E8F0] px-2.5 py-1 text-[11.5px] font-semibold text-[#475569]">
                                                    <X className="size-3" />
                                                    Cancelled
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-4 py-3.5 text-right">
                                            <Link
                                                href={`/buyer/purchases/${order._id}`}
                                                className="text-[12.5px] font-medium text-[#1E3CFF] underline underline-offset-4"
                                            >
                                                Details
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-4 text-[12.5px] text-[#64748B]">
                    <span>
                        Showing {orders.length} of {total} orders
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
                        <span className="bg-[#0D1025] px-3 py-1.5 font-semibold text-white">
                            {page}
                        </span>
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

