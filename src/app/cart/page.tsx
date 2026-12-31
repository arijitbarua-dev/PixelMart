"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { cn } from "cn";
import { useSession } from "@/lib/auth-client";
import { useCart } from "@/app/component/CartContext";
import { createStripeCheckoutAction } from "@/lib/actions/payment.actions";
import { buttonVariants } from "@/components/ui/button";

export default function CartPage() {
    const router = useRouter();
    const { data: session } = useSession();
    const { items, removeItem, clearCart } = useCart();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const subtotal = items.reduce((sum, i) => sum + i.regularPrice, 0);
    const finalAmount = items.reduce((sum, i) => sum + i.price, 0);
    const discount = Math.max(0, subtotal - finalAmount);

    const handleBuyNow = async () => {
        setError("");
        if (!session?.user) {
            router.push(`/login?callbackUrl=${encodeURIComponent("/cart")}`);
            return;
        }

        const role = ((session.user as { role?: string }).role || "buyer").toLowerCase();
        if (role !== "buyer") {
            setError("Please log in with a buyer account to purchase products.");
            return;
        }

        setLoading(true);
        try {
            const checkout = await createStripeCheckoutAction(
                items.map((item) => ({ productId: item.productId, quantity: 1 }))
            );
            if (checkout.url) {
                window.location.href = checkout.url;
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : "Checkout failed");
            setLoading(false);
        }
    };

    return (
        <main className="mx-auto min-h-[calc(100vh-140px)] max-w-6xl px-4 py-12 font-sans sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025] sm:text-[32px]">
                    Shopping Cart
                </h1>
                {items.length > 0 && (
                    <button
                        type="button"
                        onClick={clearCart}
                        className="cursor-pointer text-[13px] font-medium text-[#B91C1C] underline underline-offset-4"
                    >
                        Clear cart
                    </button>
                )}
            </div>

            {error && (
                <div className="mt-4 border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-[13px] text-[#B91C1C]">
                    {error}
                </div>
            )}

            {items.length === 0 ? (
                <div className="mt-8 border border-[#E2E8F0] bg-white p-12 text-center">
                    <p className="text-[15px] text-[#475569]">Your cart is empty.</p>
                    <Link
                        href="/products"
                        className={cn(
                            buttonVariants({ size: "default" }),
                            "mt-5 h-10 rounded-none bg-[#1E3CFF] px-6 text-[13.5px] font-medium text-white"
                        )}
                        style={{
                            clipPath:
                                "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))",
                        }}
                    >
                        Explore Products
                    </Link>
                </div>
            ) : (
                <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
                    <div className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] bg-white lg:col-span-8">
                        {items.map((item) => (
                            <div
                                key={item.productId}
                                className="flex flex-wrap items-center justify-between gap-4 p-5"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="h-14 w-20 shrink-0 overflow-hidden border border-[#E2E8F0] bg-[#EEF2FF]">
                                        {item.thumbnailUrl && (
                                            // eslint-disable-next-line @next/next/no-img-element
                                            <img
                                                src={item.thumbnailUrl}
                                                alt={item.name}
                                                className="h-full w-full object-cover"
                                            />
                                        )}
                                    </div>
                                    <div>
                                        <Link
                                            href={`/products/${item.productId}`}
                                            className="text-[15px] font-semibold text-[#0D1025] hover:text-[#1E3CFF]"
                                        >
                                            {item.name}
                                        </Link>
                                        <p className="mt-0.5 text-[12px] text-[#64748B]">
                                            By {item.sellerName}
                                            {item.fileType ? ` · ${item.fileType}` : ""}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-5">
                                    <span className="text-[15px] font-bold text-[#0D1025]">
                                        ৳{item.price.toLocaleString()}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => removeItem(item.productId)}
                                        aria-label="Remove item"
                                        className="cursor-pointer text-[#64748B] hover:text-[#B91C1C]"
                                    >
                                        <Trash2 className="size-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="border border-[#E2E8F0] bg-white p-6 lg:col-span-4">
                        <h2 className="text-[17px] font-semibold text-[#0D1025]">
                            Order summary
                        </h2>
                        <div className="mt-4 space-y-3 text-[13.5px]">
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
                                <span className="font-semibold text-[#0D1025]">
                                    Final amount
                                </span>
                                <span className="text-[22px] font-bold text-[#0D1025]">
                                    ৳{finalAmount.toLocaleString()}
                                </span>
                            </div>
                        </div>

                        <button
                            type="button"
                            disabled={loading}
                            onClick={handleBuyNow}
                            className={cn(
                                buttonVariants({ size: "default" }),
                                "mt-6 h-11 w-full cursor-pointer rounded-none bg-[#1E3CFF] text-[14px] font-medium text-white hover:bg-[#1630D9]"
                            )}
                            style={{
                                clipPath:
                                    "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))",
                            }}
                        >
                            {loading ? "Redirecting to Stripe..." : "Buy Now"}
                        </button>
                    </div>
                </div>
            )}
        </main>
    );
}

