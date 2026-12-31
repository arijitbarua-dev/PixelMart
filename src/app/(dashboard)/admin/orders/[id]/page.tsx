"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Check, Clock } from "lucide-react";
import { cn } from "cn";
import {
    getAdminOrderDetailAction,
    type AdminOrderItem,
} from "@/lib/actions/admin.actions";
import { buttonVariants } from "@/components/ui/button";

export default function AdminOrderDetailPage() {
    const { id } = useParams<{ id: string }>();
    const [order, setOrder] = useState<AdminOrderItem | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!id) return;
        getAdminOrderDetailAction(id)
            .then(setOrder)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) {
        return <div className="mx-auto max-w-6xl py-10 text-[14px] text-[#64748B]">Loading order...</div>;
    }

    if (!order) {
        return <div className="mx-auto max-w-6xl py-10 text-[14px] text-[#B91C1C]">{error || "Order not found."}</div>;
    }

    const items = order.items || [];
    const subtotal = order.subtotal ?? items.reduce((s, i) => s + i.price * (i.quantity || 1), 0);
    const discount = order.discount ?? Math.max(0, subtotal - order.totalAmount);

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                        Order {order.orderCode || order._id}
                    </h1>
                    {order.paymentStatus === "paid" ? (
                        <span className="inline-flex items-center gap-1 bg-[#DCFCE7] px-2.5 py-1 text-[11.5px] font-semibold text-[#166534]">
                            <Check className="size-3" />
                            Completed
                        </span>
                    ) : (
                        <span className="inline-flex items-center gap-1 bg-[#FEF3C7] px-2.5 py-1 text-[11.5px] font-semibold text-[#92400E]">
                            <Clock className="size-3" />
                            {order.status}
                        </span>
                    )}
                </div>

                <Link
                    href="/admin/orders"
                    className="text-[13px] font-medium text-[#0D1025] underline underline-offset-4 hover:text-[#1E3CFF]"
                >
                    Back to Orders
                </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="space-y-6 lg:col-span-7">
                    <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <h2 className="text-[16px] font-semibold text-[#0D1025]">
                            Purchased products
                        </h2>

                        <div className="mt-4 overflow-x-auto">
                            <table className="w-full min-w-[480px] text-left text-[13px]">
                                <thead>
                                    <tr className="bg-[#F8FAFC] text-[12px] font-medium text-[#64748B]">
                                        <th className="px-3.5 py-2.5">Product</th>
                                        <th className="px-3.5 py-2.5 text-right">Price</th>
                                        <th className="px-3.5 py-2.5 text-right">Commission</th>
                                        <th className="px-3.5 py-2.5 text-right">Seller earns</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#E2E8F0]">
                                    {items.map((item, idx) => {
                                        const line = item.price * (item.quantity || 1);
                                        const comm = Math.round(line * 0.1);
                                        return (
                                            <tr key={`${item.productId}-${idx}`}>
                                                <td className="px-3.5 py-3.5">
                                                    <p className="font-semibold text-[#0D1025]">
                                                        {item.title}
                                                    </p>
                                                    <p className="text-[11.5px] text-[#64748B]">
                                                        {[item.sellerName, item.fileType, item.fileSize]
                                                            .filter(Boolean)
                                                            .join(", ")}
                                                    </p>
                                                </td>
                                                <td className="px-3.5 py-3.5 text-right text-[#1E293B]">
                                                    ৳{line.toLocaleString()}
                                                </td>
                                                <td className="px-3.5 py-3.5 text-right text-[#475569]">
                                                    ৳{comm.toLocaleString()}
                                                </td>
                                                <td className="px-3.5 py-3.5 text-right font-semibold text-[#0D1025]">
                                                    ৳{(line - comm).toLocaleString()}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        <div className="mt-4 space-y-2 border-t border-[#E2E8F0] pt-4 text-[13px]">
                            <div className="flex items-center justify-between text-[#475569]">
                                <span>Subtotal</span>
                                <span className="font-medium text-[#0D1025]">
                                    ৳{subtotal.toLocaleString()}
                                </span>
                            </div>
                            {discount > 0 && (
                                <div className="flex items-center justify-between text-[#475569]">
                                    <span>Applicable discount</span>
                                    <span className="font-medium text-[#0D1025]">
                                        -৳{discount.toLocaleString()}
                                    </span>
                                </div>
                            )}
                            <div className="flex items-center justify-between border-t border-[#0D1025] pt-3">
                                <span className="font-semibold text-[#0D1025]">Final amount</span>
                                <span className="text-[20px] font-bold text-[#0D1025]">
                                    ৳{order.totalAmount.toLocaleString()}
                                </span>
                            </div>
                        </div>
                    </section>
                </div>

                <div className="space-y-6 lg:col-span-5">
                    <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <h2 className="text-[16px] font-semibold text-[#0D1025]">Buyer</h2>
                        <div className="mt-4">
                            <p className="text-[13.5px] font-semibold text-[#0D1025]">
                                {order.buyerName || "Buyer"}
                            </p>
                            <p className="text-[12px] text-[#64748B]">
                                {order.buyerEmail || "—"}
                            </p>
                        </div>

                        <Link
                            href={`/admin/users/${order.buyerId}`}
                            className={cn(
                                buttonVariants({ variant: "outline" }),
                                "mt-4 h-10 w-full rounded-none border-[#0D1025] bg-white text-[13px] font-medium text-[#0D1025]"
                            )}
                        >
                            View buyer
                        </Link>
                    </section>

                    <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <h2 className="text-[16px] font-semibold text-[#0D1025]">Payment</h2>

                        <dl className="mt-4 space-y-3 text-[13px]">
                            <div className="flex items-center justify-between">
                                <dt className="text-[#64748B]">Payment status</dt>
                                <dd className="font-semibold capitalize text-[#0D1025]">
                                    {order.paymentStatus}
                                </dd>
                            </div>
                            <div className="flex items-center justify-between">
                                <dt className="text-[#64748B]">Transaction ID</dt>
                                <dd className="font-semibold text-[#0D1025]">
                                    {order.transactionId || "—"}
                                </dd>
                            </div>
                            <div className="flex items-center justify-between">
                                <dt className="text-[#64748B]">Gateway</dt>
                                <dd className="font-semibold text-[#0D1025]">
                                    {order.gateway || "—"}
                                </dd>
                            </div>
                            <div className="flex items-center justify-between">
                                <dt className="text-[#64748B]">Amount</dt>
                                <dd className="font-semibold text-[#0D1025]">
                                    ৳{order.totalAmount.toLocaleString()}
                                </dd>
                            </div>
                        </dl>

                        <Link
                            href="/admin/payments"
                            className={cn(
                                buttonVariants({ variant: "outline" }),
                                "mt-5 h-10 w-full rounded-none border-[#0D1025] bg-white text-[13px] font-medium text-[#0D1025]"
                            )}
                        >
                            Open payment record
                        </Link>

                        <p className="mt-3 text-[11.5px] leading-[1.5] text-[#64748B]">
                            Only the payment gateway can mark an order as paid. It cannot be changed by hand.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
