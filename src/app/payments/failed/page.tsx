"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { cn } from "cn";
import {
    createStripeCheckoutAction,
    getPaymentOrderSummaryAction,
    type OrderSummary,
} from "@/lib/actions/payment.actions";
import { buttonVariants } from "@/components/ui/button";

function PaymentFailedContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const orderId = searchParams.get("orderId");

    const [order, setOrder] = useState<OrderSummary | null>(null);
    const [retrying, setRetrying] = useState(false);

    useEffect(() => {
        if (!orderId) return;
        getPaymentOrderSummaryAction(orderId)
            .then(setOrder)
            .catch(() => {});
    }, [orderId]);

    const handleTryAgain = async () => {
        if (!order || !order.items.length) {
            router.push("/cart");
            return;
        }
        setRetrying(true);
        try {
            const checkout = await createStripeCheckoutAction(
                order.items.map((i) => ({ productId: i.productId, quantity: i.quantity }))
            );
            if (checkout.url) window.location.href = checkout.url;
        } catch {
            router.push("/cart");
        }
    };

    return (
        <main className="mx-auto min-h-[calc(100vh-140px)] max-w-3xl px-4 py-14 font-sans sm:px-6">
            {/* Pixel Red X */}
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
                <rect x="0" y="0" width="8" height="8" fill="#B91C1C" />
                <rect x="32" y="0" width="8" height="8" fill="#B91C1C" />
                <rect x="8" y="8" width="8" height="8" fill="#B91C1C" />
                <rect x="24" y="8" width="8" height="8" fill="#B91C1C" />
                <rect x="16" y="16" width="8" height="8" fill="#B91C1C" />
                <rect x="8" y="24" width="8" height="8" fill="#B91C1C" />
                <rect x="24" y="24" width="8" height="8" fill="#B91C1C" />
                <rect x="0" y="32" width="8" height="8" fill="#B91C1C" />
                <rect x="32" y="32" width="8" height="8" fill="#B91C1C" />
            </svg>

            <h1 className="mt-5 text-[34px] leading-[1.12] font-bold tracking-[-0.02em] text-[#0D1025] sm:text-[40px]">
                The payment did not go through
            </h1>
            <p className="mt-3 text-[14.5px] leading-[1.6] text-[#475569]">
                Your bank declined it, and you were not charged by PixelMart. Your products are still in your cart.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                    type="button"
                    disabled={retrying}
                    onClick={handleTryAgain}
                    className={cn(
                        buttonVariants({ size: "default" }),
                        "h-10 cursor-pointer rounded-none bg-[#1E3CFF] px-5 text-[13.5px] font-medium text-white hover:bg-[#1630D9]"
                    )}
                    style={{
                        clipPath:
                            "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))",
                    }}
                >
                    {retrying ? "Redirecting..." : "Try again"}
                </button>
                <Link
                    href="/contact"
                    className={cn(
                        buttonVariants({ variant: "outline" }),
                        "h-10 rounded-none border-[#0D1025] bg-white px-5 text-[13.5px] font-medium text-[#0D1025]"
                    )}
                >
                    Contact support
                </Link>
            </div>

            <section className="mt-8 border border-[#E2E8F0] bg-white p-5 sm:p-6">
                <h2 className="text-[16px] font-semibold text-[#0D1025]">What you can try</h2>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-[13.5px] text-[#334155]">
                    <li>Check that online payments are turned on for your card or wallet.</li>
                    <li>Use another card or payment method.</li>
                    <li>Ask your bank about the declined payment, and give them the transaction ID below.</li>
                </ul>

                {order && (
                    <dl className="mt-5 space-y-3 border-t border-[#E2E8F0] pt-4 text-[13px]">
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
                            <dt className="text-[#64748B]">Amount</dt>
                            <dd className="font-bold text-[#0D1025]">
                                ৳{order.totalAmount.toLocaleString()}
                            </dd>
                        </div>
                    </dl>
                )}
            </section>
        </main>
    );
}

export default function PaymentFailedPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-white" />}>
            <PaymentFailedContent />
        </Suspense>
    );
}

