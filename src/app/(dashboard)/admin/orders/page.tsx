"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Check, Clock, X } from "lucide-react";

type OrderStatus = "Completed" | "Cancelled" | "Processing";

const orders = [
    { id: "PM-10482", buyer: "Sadia Karim", email: "sadia@example.com", avatarBg: "#C7D2FE", products: "Dokan storefront template, Express auth starter", total: "৳3,100", status: "Completed" as OrderStatus, date: "28 Dec 2026" },
    { id: "PM-10481", buyer: "Sadia Karim", email: "sadia@example.com", avatarBg: "#C7D2FE", products: "Dokan storefront template, Express auth starter", total: "৳3,100", status: "Cancelled" as OrderStatus, date: "28 Dec 2026" },
    { id: "PM-10480", buyer: "Arif Hossain", email: "arif@example.com", avatarBg: "#E0E7FF", products: "Rickshaw pattern tiles", total: "৳650", status: "Completed" as OrderStatus, date: "28 Dec 2026" },
    { id: "PM-10479", buyer: "Nusrat Jahan", email: "nusrat@example.com", avatarBg: "#DCFCE7", products: "Freelance pricing handbook", total: "৳450", status: "Completed" as OrderStatus, date: "28 Dec 2026" },
    { id: "PM-10478", buyer: "Tanvir Ahmed", email: "tanvir@example.com", avatarBg: "#FEF3C7", products: "Pulse dashboard UI kit", total: "৳3,200", status: "Processing" as OrderStatus, date: "28 Dec 2026" },
    { id: "PM-10477", buyer: "Arif Hossain", email: "arif@example.com", avatarBg: "#E0E7FF", products: "Investor pitch deck", total: "৳760", status: "Completed" as OrderStatus, date: "27 Dec 2026" },
];

export default function AdminOrdersPage() {
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        return orders.filter((o) => {
            const matchesSearch =
                !q ||
                o.id.toLowerCase().includes(q) ||
                o.email.toLowerCase().includes(q) ||
                o.buyer.toLowerCase().includes(q);
            const matchesStatus = statusFilter === "All" || o.status === statusFilter;
            return matchesSearch && matchesStatus;
        });
    }, [search, statusFilter]);

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                Orders
            </h1>

            <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                    <div className="md:col-span-9">
                        <label className="block text-[12.5px] font-medium text-[#0D1025]">
                            Search orders
                        </label>
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Order ID or buyer email"
                            className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] placeholder:text-[#94A3B8] focus:border-[#1E3CFF] focus:outline-none"
                        />
                    </div>
                    <div className="md:col-span-3">
                        <label className="block text-[12.5px] font-medium text-[#0D1025]">
                            Order status
                        </label>
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                        >
                            <option value="All">All</option>
                            <option value="Completed">Completed</option>
                            <option value="Processing">Processing</option>
                            <option value="Cancelled">Cancelled</option>
                        </select>
                    </div>
                </div>

                <div className="mt-5 overflow-x-auto">
                    <table className="w-full min-w-[760px] text-left text-[13px]">
                        <thead>
                            <tr className="bg-[#F8FAFC] text-[12px] font-medium text-[#64748B]">
                                <th className="px-4 py-3">Order ID</th>
                                <th className="px-4 py-3">Buyer</th>
                                <th className="px-4 py-3">Products</th>
                                <th className="px-4 py-3">Total</th>
                                <th className="px-4 py-3">Order status</th>
                                <th className="px-4 py-3">Order date</th>
                                <th className="px-4 py-3" />
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0]">
                            {filtered.map((order) => (
                                <tr key={order.id} className="hover:bg-[#F8FAFC]">
                                    <td className="px-4 py-3.5 font-semibold text-[#0D1025]">
                                        {order.id}
                                    </td>
                                    <td className="px-4 py-3.5">
                                        <div className="flex items-center gap-3">
                                            <div
                                                className="flex size-8 shrink-0 items-center justify-center text-[11px] font-bold text-[#0D1025]"
                                                style={{ backgroundColor: order.avatarBg }}
                                            >
                                                {order.buyer
                                                    .split(" ")
                                                    .map((n) => n[0])
                                                    .join("")}
                                            </div>
                                            <div>
                                                <p className="font-semibold text-[#0D1025]">
                                                    {order.buyer}
                                                </p>
                                                <p className="text-[11.5px] text-[#64748B]">
                                                    {order.email}
                                                </p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3.5 text-[#1E293B]">
                                        {order.products}
                                    </td>
                                    <td className="px-4 py-3.5 font-medium text-[#0D1025]">
                                        {order.total}
                                    </td>
                                    <td className="px-4 py-3.5">
                                        {order.status === "Completed" && (
                                            <span className="inline-flex items-center gap-1 bg-[#DCFCE7] px-2.5 py-1 text-[11.5px] font-semibold text-[#166534]">
                                                <Check className="size-3" />
                                                Completed
                                            </span>
                                        )}
                                        {order.status === "Cancelled" && (
                                            <span className="inline-flex items-center gap-1 bg-[#E2E8F0] px-2.5 py-1 text-[11.5px] font-semibold text-[#475569]">
                                                <X className="size-3" />
                                                Cancelled
                                            </span>
                                        )}
                                        {order.status === "Processing" && (
                                            <span className="inline-flex items-center gap-1 bg-[#FEF3C7] px-2.5 py-1 text-[11.5px] font-semibold text-[#92400E]">
                                                <Clock className="size-3" />
                                                Processing
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-4 py-3.5 text-[#475569]">{order.date}</td>
                                    <td className="px-4 py-3.5 text-right">
                                        <Link
                                            href={`/admin/orders/${order.id}`}
                                            className="text-[12.5px] font-medium text-[#1E3CFF] underline underline-offset-4"
                                        >
                                            View
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <p className="mt-4 text-[12px] text-[#64748B]">
                    An order is marked as paid only after the payment gateway confirms it. It cannot be changed by hand.
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-4 text-[12.5px] text-[#64748B]">
                    <span>Showing 1 to {filtered.length} of 5,218 orders</span>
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
                            870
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

