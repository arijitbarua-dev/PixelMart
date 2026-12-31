"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { cn } from "cn";
import { useCart } from "@/app/component/CartContext";
import {
    triggerPrivateDownloadAction,
    verifyStripePaymentAction,
    type OrderSummary,
} from "@/lib/actions/payment.actions";
import { buttonVariants } from "@/components/ui/button";

function PaymentSuccessContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { clearCart } = useCart();

    const sessionId = searchParams.get("session_id");
    const orderId = searchParams.get("orderId");

    const [order, setOrder] = useState<OrderSummary | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!sessionId || !orderId) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setError("Missing payment verification parameters.");
            setLoading(false);
            return;
        }

        let active = true;
        verifyStripePaymentAction(sessionId, orderId)
            .then((res) => {
                if (!active) return;
                if (res.verified && res.order) {
                    setOrder(res.order);
                    clearCart();
                } else {
                    router.replace(`/payments/failed?orderId=${encodeURIComponent(orderId)}`);
                }
            })
            .catch(() => {
                if (active) {
                    router.replace(`/payments/failed?orderId=${encodeURIComponent(orderId)}`);
                }
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, [sessionId, orderId, router, clearCart]);

    if (loading) {
        return (
            <main className="mx-auto min-h-[calc(100vh-140px)] max-w-3xl px-4 py-16 font-sans">
                <p className="text-[15px] text-[#475569]">Verifying payment with Stripe...</p>
            </main>
        );
    }

    if (error || !order) {
        return (
            <main className="mx-auto min-h-[calc(100vh-140px)] max-w-3xl px-4 py-16 font-sans">
                <div className="border border-[#FECACA] bg-[#FEF2F2] p-5 text-[14px] text-[#B91C1C]">
                    {error || "Could not verify payment."}
                </div>
            </main>
        );
    }

    return (
        <main className="mx-auto min-h-[calc(100vh-140px)] max-w-3xl px-4 py-14 font-sans sm:px-6">
            {/* Pixel Green Checkmark */}
            <svg width="48" height="40" viewBox="0 0 48 40" fill="none" aria-hidden="true">
                <rect x="0" y="16" width="8" height="8" fill="#058C5A" />
                <rect x="8" y="24" width="8" height="8" fill="#058C5A" />
                <rect x="16" y="32" width="8" height="8" fill="#058C5A" />
                <rect x="24" y="24" width="8" height="8" fill="#058C5A" />
                <rect x="32" y="16" width="8" height="8" fill="#058C5A" />
                <rect x="40" y="8" width="8" height="8" fill="#058C5A" />
            </svg>

            <h1 className="mt-5 text-[34px] leading-[1.12] font-bold tracking-[-0.02em] text-[#0D1025] sm:text-[40px]">
                Payment received, your files are ready
            </h1>
            <p className="mt-3 text-[14.5px] leading-[1.6] text-[#475569]">
                We verified ৳{order.totalAmount.toLocaleString()} with Stripe and saved the receipt for {order.buyerEmail}.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                    href="/buyer/purchases"
                    className={cn(
                        buttonVariants({ size: "default" }),
                        "h-10 rounded-none bg-[#1E3CFF] px-5 text-[13.5px] font-medium text-white hover:bg-[#1630D9]"
                    )}
                    style={{
                        clipPath:
                            "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))",
                    }}
                >
                    Go to My Purchases
                </Link>
                <Link
                    href="/products"
                    className={cn(
                        buttonVariants({ variant: "outline" }),
                        "h-10 rounded-none border-[#0D1025] bg-white px-5 text-[13.5px] font-medium text-[#0D1025]"
                    )}
                >
                    Explore Products
                </Link>
            </div>

            {/* Your downloads */}
            <section className="mt-8 border border-[#E2E8F0] bg-white p-5 sm:p-6">
                <h2 className="text-[16px] font-semibold text-[#0D1025]">Your downloads</h2>
                <div className="mt-4 divide-y divide-[#E2E8F0]">
                    {order.items.map((item) => (
                        <div
                            key={item.productId}
                            className="flex flex-wrap items-center justify-between gap-4 py-3.5 first:pt-1 last:pb-1"
                        >
                            <div className="flex items-center gap-3.5">
                                <div className="h-11 w-14 shrink-0 overflow-hidden border border-[#E2E8F0] bg-[#DCE5FF]">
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
                                    <p className="text-[12px] text-[#64748B]">
                                        {item.fileType || "ZIP"}, {item.fileSize || "—"}
                                    </p>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={() => triggerPrivateDownloadAction(item.productId)}
                                className="h-9 cursor-pointer bg-[#0D1025] px-4 text-[12.5px] font-medium text-white hover:bg-[#1C2143]"
                            >
                                Download
                            </button>
                        </div>
                    ))}
                </div>
            </section>

            {/* Order details */}
            <section className="mt-6 border border-[#E2E8F0] bg-white p-5 sm:p-6">
                <h2 className="text-[16px] font-semibold text-[#0D1025]">Order details</h2>
                <dl className="mt-4 space-y-3 text-[13px]">
                    <div className="flex items-center justify-between">
                        <dt className="text-[#64748B]">Order ID</dt>
                        <dd className="font-semibold text-[#0D1025]">{order.orderCode}</dd>
                    </div>
                    <div className="flex items-center justify-between">
                        <dt className="text-[#64748B]">Transaction ID</dt>
                        <dd className="font-semibold text-[#0D1025]">
                            {order.transactionId || "—"}
                        </dd>
                    </div>
                    <div className="flex items-center justify-between">
                        <dt className="text-[#64748B]">Paid on</dt>
                        <dd className="font-semibold text-[#0D1025]">
                            {new Date(order.validatedAt || order.createdAt).toLocaleString()}
                        </dd>
                    </div>
                    <div className="flex items-center justify-between">
                        <dt className="text-[#64748B]">Final amount</dt>
                        <dd className="font-bold text-[#0D1025]">
                            ৳{order.totalAmount.toLocaleString()}
                        </dd>
                    </div>
                </dl>
            </section>
        </main>
    );
}

export default function PaymentSuccessPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-white" />}>
            <PaymentSuccessContent />
        </Suspense>
    );
}

