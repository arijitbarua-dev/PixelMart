"use client";

import { useState } from "react";
import Link from "next/link";
import { Ban, Check } from "lucide-react";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";

const paidOrders = [
    { orderId: "PM-10482", products: "Dokan storefront template, Express auth starter", date: "28 Dec 2026", total: "৳3,100" },
    { orderId: "PM-10391", products: "Monsoon illustration pack", date: "14 Dec 2026", total: "৳1,100" },
    { orderId: "PM-10217", products: "Freelance pricing handbook", date: "21 Nov 2026", total: "৳450" },
    { orderId: "PM-10104", products: "Pixel icon set, 480 icons", date: "3 Nov 2026", total: "৳800" },
    { orderId: "PM-09988", products: "React table components", date: "18 Oct 2026", total: "৳1,300" },
];

export default function AdminUserDetailsPage() {
    const [role, setRole] = useState("Buyer");
    const [blocked, setBlocked] = useState(false);
    const [savedMsg, setSavedMsg] = useState("");

    const handleSaveRole = () => {
        setSavedMsg(`Role updated to ${role}.`);
    };

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                        Sadia Karim
                    </h1>
                    {blocked ? (
                        <span className="inline-flex items-center gap-1 bg-[#FEE2E2] px-2.5 py-1 text-[11.5px] font-semibold text-[#B91C1C]">
                            <Ban className="size-3" />
                            Blocked
                        </span>
                    ) : (
                        <span className="inline-flex items-center gap-1 bg-[#DCFCE7] px-2.5 py-1 text-[11.5px] font-semibold text-[#166534]">
                            <Check className="size-3" />
                            Active
                        </span>
                    )}
                </div>

                <Link
                    href="/admin/users"
                    className="text-[13px] font-medium text-[#0D1025] underline underline-offset-4 hover:text-[#1E3CFF]"
                >
                    Back to Users
                </Link>
            </div>

            {savedMsg && (
                <div className="border border-[#BBF7D0] bg-[#DCFCE7] px-4 py-2.5 text-[13px] font-medium text-[#166534]">
                    {savedMsg}
                </div>
            )}

            {/* KPI Strip */}
            <div className="grid grid-cols-1 divide-y divide-[#E2E8F0] border border-[#E2E8F0] bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                <div className="p-5">
                    <p className="text-[12.5px] text-[#475569]">Paid orders</p>
                    <p className="mt-1.5 text-[28px] font-bold text-[#0D1025]">5</p>
                </div>
                <div className="p-5">
                    <p className="text-[12.5px] text-[#475569]">Total amount spent</p>
                    <p className="mt-1.5 text-[28px] font-bold text-[#0D1025]">৳6,750</p>
                </div>
                <div className="p-5">
                    <p className="text-[12.5px] text-[#475569]">Reviews written</p>
                    <p className="mt-1.5 text-[28px] font-bold text-[#0D1025]">4</p>
                </div>
            </div>

            {/* Body */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Paid Orders */}
                <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6 lg:col-span-7">
                    <h2 className="text-[16px] font-semibold text-[#0D1025]">
                        Paid orders
                    </h2>

                    <div className="mt-4 overflow-x-auto">
                        <table className="w-full min-w-[480px] text-left text-[13px]">
                            <thead>
                                <tr className="bg-[#F8FAFC] text-[12px] font-medium text-[#64748B]">
                                    <th className="px-3.5 py-2.5">Order ID</th>
                                    <th className="px-3.5 py-2.5">Products</th>
                                    <th className="px-3.5 py-2.5">Date</th>
                                    <th className="px-3.5 py-2.5 text-right">Total</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0]">
                                {paidOrders.map((o) => (
                                    <tr key={o.orderId} className="hover:bg-[#F8FAFC]">
                                        <td className="px-3.5 py-3 font-semibold text-[#0D1025]">
                                            <Link href={`/admin/orders/${o.orderId}`} className="hover:text-[#1E3CFF]">
                                                {o.orderId}
                                            </Link>
                                        </td>
                                        <td className="px-3.5 py-3 text-[#1E293B]">{o.products}</td>
                                        <td className="px-3.5 py-3 text-[#475569]">{o.date}</td>
                                        <td className="px-3.5 py-3 text-right font-medium text-[#0D1025]">
                                            {o.total}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Right Sidebar Cards */}
                <div className="space-y-6 lg:col-span-5">
                    {/* Account Card */}
                    <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <h2 className="text-[16px] font-semibold text-[#0D1025]">Account</h2>

                        <div className="mt-4 flex items-center gap-3">
                            <div className="flex size-11 shrink-0 items-center justify-center bg-[#C7D2FE] text-[13px] font-bold text-[#0D1025]">
                                SK
                            </div>
                            <div>
                                <p className="text-[14px] font-semibold text-[#0D1025]">
                                    Sadia Karim
                                </p>
                                <p className="text-[12.5px] text-[#64748B]">sadia@example.com</p>
                            </div>
                        </div>

                        <dl className="mt-5 space-y-3 text-[13px]">
                            <div className="flex items-center justify-between">
                                <dt className="text-[#64748B]">Phone</dt>
                                <dd className="font-semibold text-[#0D1025]">01XXXXXXXXX</dd>
                            </div>
                            <div className="flex items-center justify-between">
                                <dt className="text-[#64748B]">Registered</dt>
                                <dd className="font-semibold text-[#0D1025]">14 Aug 2026</dd>
                            </div>
                            <div className="flex items-center justify-between">
                                <dt className="text-[#64748B]">Seller application</dt>
                                <dd>
                                    <Link
                                        href="/admin/seller-applications"
                                        className="font-semibold text-[#1E3CFF] underline underline-offset-4"
                                    >
                                        Pending
                                    </Link>
                                </dd>
                            </div>
                        </dl>

                        <div className="mt-5">
                            <label className="block text-[12.5px] font-medium text-[#0D1025]">
                                Role
                            </label>
                            <select
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                            >
                                <option value="Buyer">Buyer</option>
                                <option value="Seller">Seller</option>
                                <option value="Admin">Admin</option>
                            </select>

                            <button
                                type="button"
                                onClick={handleSaveRole}
                                className={cn(
                                    buttonVariants({ size: "default" }),
                                    "mt-3 h-10 w-full rounded-none bg-[#1E3CFF] text-[13.5px] font-medium text-white hover:bg-[#1630D9]"
                                )}
                                style={{
                                    clipPath:
                                        "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))",
                                }}
                            >
                                Save role
                            </button>
                        </div>
                    </section>

                    {/* Access Card */}
                    <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <h2 className="text-[16px] font-semibold text-[#0D1025]">Access</h2>
                        <p className="mt-2 text-[12.5px] leading-[1.55] text-[#475569]">
                            Sadia will not be able to buy, sell, upload or open a dashboard until you unblock the account.
                        </p>
                        <button
                            type="button"
                            onClick={() => setBlocked((b) => !b)}
                            className="mt-4 h-10 w-full cursor-pointer border border-[#B91C1C] bg-white text-[13.5px] font-medium text-[#B91C1C] transition-colors hover:bg-[#FEF2F2]"
                        >
                            {blocked ? "Unblock account" : "Block account"}
                        </button>
                    </section>
                </div>
            </div>
        </div>
    );
}

