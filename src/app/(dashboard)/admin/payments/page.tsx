"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Check, Clock, X } from "lucide-react";

type PaymentStatus = "Paid" | "Failed" | "Pending";

interface PaymentRecord {
    txnId: string;
    orderId: string;
    buyer: string;
    gateway: string;
    amount: string;
    status: PaymentStatus;
    validationDate: string;
    gatewayStatus: string;
    validationId: string;
    method: string;
    result: string;
}

const payments: PaymentRecord[] = [
    {
        txnId: "TXN-8F3A21C7",
        orderId: "PM-10482",
        buyer: "Sadia Karim",
        gateway: "SSLCommerz",
        amount: "৳3,100",
        status: "Paid",
        validationDate: "28 Dec 2026, 4:13 PM",
        gatewayStatus: "VALIDATED",
        validationId: "VAL-2612281613",
        method: "Mobile banking",
        result: "Amount and order match",
    },
    {
        txnId: "TXN-71D0B94E",
        orderId: "PM-10481",
        buyer: "Sadia Karim",
        gateway: "SSLCommerz",
        amount: "৳3,100",
        status: "Failed",
        validationDate: "28 Dec 2026, 4:06 PM",
        gatewayStatus: "FAILED",
        validationId: "VAL-2612281606",
        method: "Card",
        result: "Transaction declined by issuer",
    },
    {
        txnId: "TXN-5C22E8A1",
        orderId: "PM-10480",
        buyer: "Arif Hossain",
        gateway: "SSLCommerz",
        amount: "৳650",
        status: "Paid",
        validationDate: "28 Dec 2026, 2:40 PM",
        gatewayStatus: "VALIDATED",
        validationId: "VAL-2612281440",
        method: "Mobile banking",
        result: "Amount and order match",
    },
    {
        txnId: "TXN-49AF0D36",
        orderId: "PM-10479",
        buyer: "Nusrat Jahan",
        gateway: "SSLCommerz",
        amount: "৳450",
        status: "Paid",
        validationDate: "28 Dec 2026, 1:18 PM",
        gatewayStatus: "VALIDATED",
        validationId: "VAL-2612281318",
        method: "Mobile banking",
        result: "Amount and order match",
    },
    {
        txnId: "TXN-3B7E61F8",
        orderId: "PM-10478",
        buyer: "Tanvir Ahmed",
        gateway: "SSLCommerz",
        amount: "৳3,200",
        status: "Pending",
        validationDate: "Waiting for gateway",
        gatewayStatus: "PENDING",
        validationId: "VAL-2612280000",
        method: "Mobile banking",
        result: "Awaiting gateway IPN confirmation",
    },
];

export default function AdminPaymentsPage() {
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [selectedTxn, setSelectedTxn] = useState(payments[0].txnId);

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        return payments.filter((p) => {
            const matchesSearch = !q || p.txnId.toLowerCase().includes(q);
            const matchesStatus = statusFilter === "All" || p.status === statusFilter;
            return matchesSearch && matchesStatus;
        });
    }, [search, statusFilter]);

    const active = payments.find((p) => p.txnId === selectedTxn) || payments[0];

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                Payments
            </h1>

            <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                    <div className="md:col-span-9">
                        <label className="block text-[12.5px] font-medium text-[#0D1025]">
                            Search payments
                        </label>
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Transaction ID"
                            className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] placeholder:text-[#94A3B8] focus:border-[#1E3CFF] focus:outline-none"
                        />
                    </div>
                    <div className="md:col-span-3">
                        <label className="block text-[12.5px] font-medium text-[#0D1025]">
                            Payment status
                        </label>
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                        >
                            <option value="All">All</option>
                            <option value="Paid">Paid</option>
                            <option value="Failed">Failed</option>
                            <option value="Pending">Pending</option>
                        </select>
                    </div>
                </div>

                <div className="mt-5 overflow-x-auto">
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
                            {filtered.map((p) => (
                                <tr key={p.txnId} className="hover:bg-[#F8FAFC]">
                                    <td className="px-4 py-3.5 font-semibold text-[#0D1025]">
                                        {p.txnId}
                                    </td>
                                    <td className="px-4 py-3.5 text-[#1E293B]">
                                        <Link href={`/admin/orders/${p.orderId}`} className="hover:text-[#1E3CFF]">
                                            {p.orderId}
                                        </Link>
                                    </td>
                                    <td className="px-4 py-3.5 text-[#1E293B]">{p.buyer}</td>
                                    <td className="px-4 py-3.5 text-[#475569]">{p.gateway}</td>
                                    <td className="px-4 py-3.5 font-medium text-[#0D1025]">
                                        {p.amount}
                                    </td>
                                    <td className="px-4 py-3.5">
                                        {p.status === "Paid" && (
                                            <span className="inline-flex items-center gap-1 bg-[#DCFCE7] px-2.5 py-1 text-[11.5px] font-semibold text-[#166534]">
                                                <Check className="size-3" />
                                                Paid
                                            </span>
                                        )}
                                        {p.status === "Failed" && (
                                            <span className="inline-flex items-center gap-1 bg-[#FEE2E2] px-2.5 py-1 text-[11.5px] font-semibold text-[#B91C1C]">
                                                <X className="size-3" />
                                                Failed
                                            </span>
                                        )}
                                        {p.status === "Pending" && (
                                            <span className="inline-flex items-center gap-1 bg-[#FEF3C7] px-2.5 py-1 text-[11.5px] font-semibold text-[#92400E]">
                                                <Clock className="size-3" />
                                                Pending
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-4 py-3.5 text-[#475569]">
                                        {p.validationDate}
                                    </td>
                                    <td className="px-4 py-3.5 text-right">
                                        <button
                                            type="button"
                                            onClick={() => setSelectedTxn(p.txnId)}
                                            className="cursor-pointer text-[12.5px] font-medium text-[#1E3CFF] underline underline-offset-4"
                                        >
                                            Details
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-4 text-[12.5px] text-[#64748B]">
                    <span>Showing 1 to {filtered.length} of 5,604 payments</span>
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
                            1121
                        </button>
                        <button type="button" className="border border-[#E2E8F0] px-3 py-1.5 text-[#0D1025]">
                            Next
                        </button>
                    </div>
                </div>
            </section>

            {/* Validation Details */}
            <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <h2 className="text-[17px] font-semibold text-[#0D1025]">
                        Validation details for {active.txnId}
                    </h2>
                    {active.status === "Paid" && (
                        <span className="inline-flex items-center gap-1 bg-[#DCFCE7] px-2.5 py-1 text-[11.5px] font-semibold text-[#166534]">
                            <Check className="size-3" />
                            Paid
                        </span>
                    )}
                    {active.status === "Failed" && (
                        <span className="inline-flex items-center gap-1 bg-[#FEE2E2] px-2.5 py-1 text-[11.5px] font-semibold text-[#B91C1C]">
                            <X className="size-3" />
                            Failed
                        </span>
                    )}
                    {active.status === "Pending" && (
                        <span className="inline-flex items-center gap-1 bg-[#FEF3C7] px-2.5 py-1 text-[11.5px] font-semibold text-[#92400E]">
                            <Clock className="size-3" />
                            Pending
                        </span>
                    )}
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
                        <span className="font-semibold text-[#0D1025]">BDT</span>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-[#64748B]">Validation ID</span>
                        <span className="font-semibold text-[#0D1025]">
                            {active.validationId}
                        </span>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-[#64748B]">Payment method</span>
                        <span className="font-semibold text-[#0D1025]">{active.method}</span>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-[#64748B]">Order amount</span>
                        <span className="font-semibold text-[#0D1025]">{active.amount}</span>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-[#64748B]">Checked by server</span>
                        <span className="font-semibold text-[#0D1025]">
                            {active.validationDate}
                        </span>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-[#64748B]">Amount confirmed by gateway</span>
                        <span className="font-semibold text-[#0D1025]">{active.amount}</span>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-[#64748B]">Result</span>
                        <span className="font-semibold text-[#0D1025]">{active.result}</span>
                    </div>
                </div>

                <p className="mt-5 text-[12px] text-[#64748B]">
                    Card and wallet numbers are never stored or shown here.
                </p>
            </section>
        </div>
    );
}

