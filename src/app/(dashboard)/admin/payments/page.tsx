"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Clock, X } from "lucide-react";
import {
    getAdminPaymentsAction,
    type AdminPaymentItem,
} from "@/lib/actions/admin.actions";

export default function AdminPaymentsPage() {
    const [payments, setPayments] = useState<AdminPaymentItem[]>([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [selectedTxn, setSelectedTxn] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;
        getAdminPaymentsAction({ search, status: statusFilter, page })
            .then((res) => {
                if (!active) return;
                setPayments(res.items);
                setTotal(res.total);
                if (res.items.length > 0 && !res.items.some((p) => p.transactionId === selectedTxn)) {
                    setSelectedTxn(res.items[0].transactionId);
                }
            })
            .catch((err) => {
                if (active) setError(err instanceof Error ? err.message : "Failed to load payments");
            })
            .finally(() => {
                if (active) setLoading(false);
            });
        return () => {
            active = false;
        };
    }, [search, statusFilter, page, selectedTxn]);

    const active = payments.find((p) => p.transactionId === selectedTxn) || payments[0] || null;

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                Payments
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
                            Search payments
                        </label>
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => {
                                setPage(1);
                                setSearch(e.target.value);
                            }}
                            placeholder="Transaction ID"
                            className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025]"
                        />
                    </div>
                    <div className="md:col-span-3">
                        <label className="block text-[12.5px] font-medium text-[#0D1025]">
                            Payment status
                        </label>
                        <select
                            value={statusFilter}
                            onChange={(e) => {
                                setPage(1);
                                setStatusFilter(e.target.value);
                            }}
                            className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025]"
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
                    ) : payments.length === 0 ? (
                        <p className="py-8 text-[13.5px] text-[#64748B]">No payments found.</p>
                    ) : (
                        <table className="w-full min-w-[740px] text-left text-[13px]">
                            <thead>
                                <tr className="bg-[#F8FAFC] text-[12px] font-medium text-[#64748B]">
                                    <th className="px-4 py-3">Transaction ID</th>
                                    <th className="px-4 py-3">Order ID</th>
                                    <th className="px-4 py-3">Buyer</th>
                                    <th className="px-4 py-3">Gateway</th>
                                    <th className="px-4 py-3">Amount</th>
                                    <th className="px-4 py-3">Payment status</th>
                                    <th className="px-4 py-3">Validation date</th>
                                    <th className="px-4 py-3" />
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0]">
                                {payments.map((p) => (
                                    <tr key={p._id} className="hover:bg-[#F8FAFC]">
                                        <td className="px-4 py-3.5 font-semibold text-[#0D1025]">
                                            {p.transactionId}
                                        </td>
                                        <td className="px-4 py-3.5 text-[#1E293B]">
                                            <Link href={`/admin/orders/${p.orderId}`} className="hover:text-[#1E3CFF]">
                                                {p.orderId}
                                            </Link>
                                        </td>
                                        <td className="px-4 py-3.5 text-[#1E293B]">
                                            {p.buyerName || p.buyerEmail || "Buyer"}
                                        </td>
                                        <td className="px-4 py-3.5 text-[#475569]">{p.gateway}</td>
                                        <td className="px-4 py-3.5 font-medium text-[#0D1025]">
                                            ৳{p.amount.toLocaleString()}
                                        </td>
                                        <td className="px-4 py-3.5">
                                            {p.status === "paid" && (
                                                <span className="inline-flex items-center gap-1 bg-[#DCFCE7] px-2.5 py-1 text-[11.5px] font-semibold text-[#166534]">
                                                    <Check className="size-3" />
                                                    Paid
                                                </span>
                                            )}
                                            {p.status === "failed" && (
                                                <span className="inline-flex items-center gap-1 bg-[#FEE2E2] px-2.5 py-1 text-[11.5px] font-semibold text-[#B91C1C]">
                                                    <X className="size-3" />
                                                    Failed
                                                </span>
                                            )}
                                            {p.status === "pending" && (
                                                <span className="inline-flex items-center gap-1 bg-[#FEF3C7] px-2.5 py-1 text-[11.5px] font-semibold text-[#92400E]">
                                                    <Clock className="size-3" />
                                                    Pending
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-4 py-3.5 text-[#475569]">
                                            {p.validatedAt
                                                ? new Date(p.validatedAt).toLocaleString()
                                                : "Waiting for gateway"}
                                        </td>
                                        <td className="px-4 py-3.5 text-right">
                                            <button
                                                type="button"
                                                onClick={() => setSelectedTxn(p.transactionId)}
                                                className="cursor-pointer text-[12.5px] font-medium text-[#1E3CFF] underline underline-offset-4"
                                            >
                                                Details
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#E2E8F0] pt-4 text-[12.5px] text-[#64748B]">
                    <span>
                        Showing {payments.length} of {total} payments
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

            {active && (
                <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <h2 className="text-[17px] font-semibold text-[#0D1025]">
                            Validation details for {active.transactionId}
                        </h2>
                        <span className="text-[12px] font-semibold uppercase text-[#0D1025]">
                            {active.status}
                        </span>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-x-12 gap-y-3 text-[13px] md:grid-cols-2">
                        <div className="flex items-center justify-between">
                            <span className="text-[#64748B]">Gateway status</span>
                            <span className="font-semibold text-[#0D1025]">
                                {active.gatewayStatus}
                            </span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-[#64748B]">Currency</span>
                            <span className="font-semibold text-[#0D1025]">
                                {active.currency}
                            </span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-[#64748B]">Validation ID</span>
                            <span className="font-semibold text-[#0D1025]">
                                {active.validationId}
                            </span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-[#64748B]">Payment method</span>
                            <span className="font-semibold text-[#0D1025]">
                                {active.paymentMethod}
                            </span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-[#64748B]">Order amount</span>
                            <span className="font-semibold text-[#0D1025]">
                                ৳{active.amount.toLocaleString()}
                            </span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-[#64748B]">Checked by server</span>
                            <span className="font-semibold text-[#0D1025]">
                                {active.validatedAt
                                    ? new Date(active.validatedAt).toLocaleString()
                                    : "Pending"}
                            </span>
                        </div>
                    </div>

                    <p className="mt-5 text-[12px] text-[#64748B]">
                        Card and wallet numbers are never stored or shown here.
                    </p>
                </section>
            )}
        </div>
    );
}
