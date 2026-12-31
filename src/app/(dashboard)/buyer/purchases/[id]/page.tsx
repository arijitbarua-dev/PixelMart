"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Check, X } from "lucide-react";
import { cn } from "cn";
import {
    getBuyerPurchaseByIdAction,
    type BuyerOrderItem,
} from "@/lib/actions/buyer.actions";
import { triggerPrivateDownloadAction } from "@/lib/actions/payment.actions";
import { buttonVariants } from "@/components/ui/button";

export default function BuyerOrderDetailsPage() {
    const { id } = useParams<{ id: string }>();
    const [order, setOrder] = useState<BuyerOrderItem | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!id) return;
        let active = true;
        getBuyerPurchaseByIdAction(id)
            .then((res) => {
                if (active) setOrder(res);
            })
            .catch((err) => {
                if (active) setError(err instanceof Error ? err.message : "Failed to load order");
            })
            .finally(() => {
                if (active) setLoading(false);
            });
        return () => {
            active = false;
        };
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
                <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                    Order {order.orderCode || order._id}
                </h1>
                <Link
                    href="/buyer/purchases"
                    className="text-[13px] font-medium text-[#0D1025] underline underline-offset-4 hover:text-[#1E3CFF]"
                >
                    Back to My Purchases
                </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Purchased Products */}
                <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6 lg:col-span-7">
                    <h2 className="text-[16px] font-semibold text-[#0D1025]">
                        Purchased products
                    </h2>

                    <div className="mt-4 divide-y divide-[#E2E8F0]">
                        {items.map((item, idx) => (
                            <div
                                key={`${item.productId}-${idx}`}
                                className="flex flex-wrap items-center justify-between gap-4 py-4 first:pt-1"
                            >
                                <div className="flex items-center gap-3.5">
                                    <div className="h-12 w-16 shrink-0 overflow-hidden border border-[#E2E8F0] bg-[#DCE5FF]">
                                        {item.thumbnailUrl && (
                                            // eslint-disable-next-line @next/next/no-img-element
                                            <img
                                                src={item.thumbnailUrl}
                                                alt={item.title}
                                                className="h-full w-full object-cover"
                                            />
                                        )}
                                    </div>
                                    <div>
                                        <p className="text-[14px] font-semibold text-[#0D1025]">
                                            {item.title}
                                        </p>
                                        <p className="mt-0.5 text-[12px] text-[#64748B]">
                                            {[item.sellerName, item.fileType, item.fileSize]
                                                .filter(Boolean)
                                                .join(", ")}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <span className="text-[14px] font-bold text-[#0D1025]">
                                        ৳{item.price.toLocaleString()}
                                    </span>
                                    {order.paymentStatus === "paid" && (
                                        <button
                                            type="button"
                                            onClick={() => triggerPrivateDownloadAction(item.productId)}
                                            className="h-9 cursor-pointer bg-[#0D1025] px-4 text-[12.5px] font-medium text-white hover:bg-[#1C2143]"
                                        >
                                            Download
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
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

                {/* Transaction Card */}
                <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6 lg:col-span-5">
                    <h2 className="text-[16px] font-semibold text-[#0D1025]">
                        Transaction
                    </h2>

                    <dl className="mt-4 space-y-3.5 text-[13px]">
                        <div className="flex items-center justify-between">
                            <dt className="text-[#64748B]">Payment status</dt>
                            <dd>
                                {order.paymentStatus === "paid" ? (
                                    <span className="inline-flex items-center gap-1 bg-[#DCFCE7] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#166534]">
                                        <Check className="size-3" />
                                        Paid
                                    </span>
                                ) : (
                                    <span className="inline-flex items-center gap-1 bg-[#FEE2E2] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#B91C1C]">
                                        <X className="size-3" />
                                        {order.paymentStatus}
                                    </span>
                                )}
                            </dd>
                        </div>

                        <div className="flex items-center justify-between">
                            <dt className="text-[#64748B]">Order status</dt>
                            <dd>
                                {order.status === "completed" ? (
                                    <span className="inline-flex items-center gap-1 bg-[#DCFCE7] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#166534]">
                                        <Check className="size-3" />
                                        Completed
                                    </span>
                                ) : (
                                    <span className="inline-flex items-center gap-1 bg-[#E2E8F0] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#475569]">
                                        <X className="size-3" />
                                        {order.status}
                                    </span>
                                )}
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
                            <dt className="text-[#64748B]">Paid with</dt>
                            <dd className="font-semibold text-[#0D1025]">
                                {order.paymentMethod || "Mobile banking"}
                            </dd>
                        </div>

                        <div className="flex items-center justify-between">
                            <dt className="text-[#64748B]">Purchase date</dt>
                            <dd className="font-semibold text-[#0D1025]">
                                {new Date(order.createdAt).toLocaleString()}
                            </dd>
                        </div>

                        <div className="flex items-center justify-between">
                            <dt className="text-[#64748B]">Confirmed</dt>
                            <dd className="font-semibold text-[#0D1025]">
                                {order.validatedAt
                                    ? new Date(order.validatedAt).toLocaleString()
                                    : new Date(order.createdAt).toLocaleString()}
                            </dd>
                        </div>
                    </dl>

                    <button
                        type="button"
                        onClick={() => window.print()}
                        className={cn(
                            buttonVariants({ variant: "outline" }),
                            "mt-6 h-10 w-full cursor-pointer rounded-none border-[#0D1025] bg-white text-[13px] font-medium text-[#0D1025] hover:bg-[#0D1025] hover:text-white"
                        )}
                    >
                        Print receipt
                    </button>
                </section>
            </div>
        </div>
    );
}

