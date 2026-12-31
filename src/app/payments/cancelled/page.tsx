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
import { useCart } from "@/app/component/CartContext";
import { buttonVariants } from "@/components/ui/button";

function PaymentCancelledContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const orderId = searchParams.get("orderId");
    const { items: cartItems } = useCart();

    const [order, setOrder] = useState<OrderSummary | null>(null);
    const [retrying, setRetrying] = useState(false);

    useEffect(() => {
        if (!orderId) return;
        getPaymentOrderSummaryAction(orderId)
            .then(setOrder)
            .catch(() => {});
    }, [orderId]);

    const displayItems =
        order?.items.map((i) => ({
            productId: i.productId,
            title: i.title,
            price: i.regularPrice || i.price,
            thumbnailUrl: i.thumbnailUrl,
        })) ||
        cartItems.map((i) => ({
            productId: i.productId,
            title: i.name,
            price: i.regularPrice,
            thumbnailUrl: i.thumbnailUrl,
        }));

    const subtotal =
        order?.subtotal ?? cartItems.reduce((sum, i) => sum + i.regularPrice, 0);
    const finalAmount =
        order?.totalAmount ?? cartItems.reduce((sum, i) => sum + i.price, 0);
    const discount = order?.discount ?? Math.max(0, subtotal - finalAmount);

    const handleReturnToCheckout = async () => {
        const checkoutItems =
            order?.items.map((i) => ({ productId: i.productId, quantity: i.quantity })) ||
            cartItems.map((i) => ({ productId: i.productId, quantity: 1 }));

        if (checkoutItems.length === 0) {
            router.push("/cart");
            return;
        }
        setRetrying(true);
        try {
            const checkout = await createStripeCheckoutAction(checkoutItems);
            if (checkout.url) window.location.href = checkout.url;
        } catch {
            router.push("/cart");
        }
    };

    return (
        <main className="mx-auto min-h-[calc(100vh-140px)] max-w-3xl px-4 py-14 font-sans sm:px-6">
            {/* Pixel Dark X */}
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
                <rect x="0" y="0" width="8" height="8" fill="#0D1025" />
                <rect x="32" y="0" width="8" height="8" fill="#0D1025" />
                <rect x="8" y="8" width="8" height="8" fill="#0D1025" />
                <rect x="24" y="8" width="8" height="8" fill="#0D1025" />
                <rect x="16" y="16" width="8" height="8" fill="#0D1025" />
                <rect x="8" y="24" width="8" height="8" fill="#0D1025" />
                <rect x="24" y="24" width="8" height="8" fill="#0D1025" />
                <rect x="0" y="32" width="8" height="8" fill="#0D1025" />
                <rect x="32" y="32" width="8" height="8" fill="#0D1025" />
            </svg>

            <h1 className="mt-5 text-[34px] leading-[1.12] font-bold tracking-[-0.02em] text-[#0D1025] sm:text-[40px]">
                You cancelled the payment
            </h1>
            <p className="mt-3 text-[14.5px] leading-[1.6] text-[#475569]">
                Nothing was charged. Your cart is saved, so you can finish the order when you are ready.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                    type="button"
                    disabled={retrying}
                    onClick={handleReturnToCheckout}
                    className={cn(
                        buttonVariants({ size: "default" }),
                        "h-10 cursor-pointer rounded-none bg-[#1E3CFF] px-5 text-[13.5px] font-medium text-white hover:bg-[#1630D9]"
                    )}
                    style={{
                        clipPath:
                            "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))",
                    }}
                >
                    {retrying ? "Redirecting..." : "Return to checkout"}
                </button>
                <Link
                    href="/cart"
                    className={cn(
                        buttonVariants({ variant: "outline" }),
                        "h-10 rounded-none border-[#0D1025] bg-white px-5 text-[13.5px] font-medium text-[#0D1025]"
                    )}
                >
                    View cart
                </Link>
            </div>

            {displayItems.length > 0 && (
                <section className="mt-8 border border-[#E2E8F0] bg-white p-5 sm:p-6">
                    <div className="divide-y divide-[#E2E8F0]">
                        {displayItems.map((item) => (
                            <div
                                key={item.productId}
                                className="flex items-center justify-between gap-4 py-3.5 first:pt-1"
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
                                    <p className="text-[14px] font-semibold text-[#0D1025]">
                                        {item.title}
                                    </p>
                                </div>
                                <span className="text-[14px] font-semibold text-[#0D1025]">
                                    ৳{item.price.toLocaleString()}
                                </span>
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
                        <div className="flex items-center justify-between text-[#475569]">
                            <span>Applicable discount</span>
                            <span className="font-medium text-[#0D1025]">
                                -৳{discount.toLocaleString()}
                            </span>
                        </div>
                        <div className="flex items-center justify-between border-t border-[#0D1025] pt-3">
                            <span className="font-semibold text-[#0D1025]">Final amount</span>
                            <span className="text-[20px] font-bold text-[#0D1025]">
                                ৳{finalAmount.toLocaleString()}
                            </span>
                        </div>
                    </div>
                </section>
            )}
        </main>
    );
}

export default function PaymentCancelledPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-white" />}>
            <PaymentCancelledContent />
        </Suspense>
    );
}

