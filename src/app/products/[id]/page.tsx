"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Check, Star } from "lucide-react";
import { cn } from "cn";
import { useSession } from "@/lib/auth-client";
import { useCart } from "@/app/component/CartContext";
import {
    getPublicProductDetailAction,
    type ProductDetailResponse,
} from "@/lib/actions/product.actions";
import { createStripeCheckoutAction } from "@/lib/actions/payment.actions";
import { buttonVariants } from "@/components/ui/button";

export default function ProductDetailsPage() {
    const { id } = useParams<{ id: string }>();
    const router = useRouter();
    const { data: session } = useSession();
    const { addItem } = useCart();

    const [data, setData] = useState<ProductDetailResponse | null>(null);
    const [activeImg, setActiveImg] = useState("");
    const [loading, setLoading] = useState(true);
    const [buying, setBuying] = useState(false);
    const [addedMsg, setAddedMsg] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!id) return;
        let active = true;
        getPublicProductDetailAction(id)
            .then((res) => {
                if (!active) return;
                setData(res);
                setActiveImg(
                    res.product.thumbnailUrl || res.product.previewImages?.[0] || ""
                );
            })
            .catch((err) => {
                if (active) setError(err instanceof Error ? err.message : "Product not found");
            })
            .finally(() => {
                if (active) setLoading(false);
            });
        return () => {
            active = false;
        };
    }, [id]);

    if (loading) {
        return (
            <main className="mx-auto min-h-screen max-w-7xl px-4 py-12 text-[14px] text-[#64748B]">
                Loading product...
            </main>
        );
    }

    if (!data) {
        return (
            <main className="mx-auto min-h-screen max-w-7xl px-4 py-12 text-[14px] text-[#B91C1C]">
                {error || "Product not found."}
            </main>
        );
    }

    const { product, seller, reviews, ratingSummary, moreFromSeller } = data;
    const hasDiscount =
        product.discountPrice !== null &&
        product.discountPrice !== undefined &&
        product.discountPrice < product.regularPrice;
    const finalPrice = hasDiscount ? product.discountPrice! : product.regularPrice;
    const savings = hasDiscount ? product.regularPrice - finalPrice : 0;

    const gallery = [
        ...(product.thumbnailUrl ? [product.thumbnailUrl] : []),
        ...(product.previewImages || []),
    ];

    const handleBuyNow = async () => {
        setError("");
        if (!session?.user) {
            router.push(
                `/login?product=${encodeURIComponent(product.name)}&callbackUrl=${encodeURIComponent(
                    `/products/${product._id}`
                )}`
            );
            return;
        }

        const role = ((session.user as { role?: string }).role || "buyer").toLowerCase();
        if (role !== "buyer") {
            setError("Please log in with a buyer account to purchase products.");
            return;
        }

        setBuying(true);
        try {
            const checkout = await createStripeCheckoutAction([
                { productId: product._id, quantity: 1 },
            ]);
            if (checkout.url) {
                window.location.href = checkout.url;
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to start checkout");
            setBuying(false);
        }
    };

    const handleAddToCart = () => {
        addItem({
            productId: product._id,
            name: product.name,
            sellerName: seller.storeName || product.sellerName,
            regularPrice: product.regularPrice,
            price: finalPrice,
            thumbnailUrl: product.thumbnailUrl,
            fileType: product.fileType,
            fileSize: product.fileSize,
        });
        setAddedMsg(true);
        setTimeout(() => setAddedMsg(false), 2000);
    };

    return (
        <main className="w-full bg-white font-sans">
            {/* Top Section */}
            <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="text-[12.5px] text-[#64748B]">
                    <Link href="/products" className="hover:text-[#0D1025]">
                        Explore Products
                    </Link>{" "}
                    / <span>{product.category}</span>
                </div>

                {error && (
                    <div className="mt-4 border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-[13px] text-[#B91C1C]">
                        {error}
                    </div>
                )}

                <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12">
                    {/* Left Gallery */}
                    <div className="lg:col-span-6">
                        <div className="aspect-[16/11] w-full overflow-hidden border border-[#E2E8F0] bg-[#EEF2FF]">
                            {activeImg && (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                    src={activeImg}
                                    alt={product.name}
                                    className="h-full w-full object-cover"
                                />
                            )}
                        </div>

                        {gallery.length > 1 && (
                            <div className="mt-3 grid grid-cols-4 gap-3">
                                {gallery.slice(0, 4).map((img, i) => (
                                    <button
                                        key={i}
                                        type="button"
                                        onClick={() => setActiveImg(img)}
                                        className={cn(
                                            "aspect-[16/10] cursor-pointer overflow-hidden border bg-[#F8FAFC]",
                                            activeImg === img
                                                ? "border-2 border-[#1E3CFF]"
                                                : "border-[#E2E8F0]"
                                        )}
                                    >
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={img} alt="" className="h-full w-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Right Buy Panel */}
                    <div className="lg:col-span-6">
                        <span className="inline-block bg-[#EEF2FF] px-3 py-1 text-[12px] font-medium text-[#1E293B]">
                            {product.category}
                        </span>

                        <h1 className="mt-3 text-[32px] font-bold tracking-[-0.02em] text-[#0D1025] sm:text-[36px]">
                            {product.name}
                        </h1>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
                            <Link
                                href={`/products/seller/${product.sellerId}`}
                                className="flex items-center gap-3 hover:opacity-85"
                            >
                                <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden bg-[#FACC35] text-[12px] font-bold text-[#0D1025]">
                                    {seller.image ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img
                                            src={seller.image}
                                            alt={seller.storeName || product.sellerName}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        (seller.storeName || product.sellerName || "S")
                                            .slice(0, 2)
                                            .toUpperCase()
                                    )}
                                </div>
                                <div>
                                    <p className="text-[13.5px] font-semibold text-[#0D1025]">
                                        {seller.storeName || product.sellerName}
                                    </p>
                                    <p className="text-[12px] text-[#64748B]">View profile</p>
                                </div>
                            </Link>

                            <div className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0D1025]">
                                <Star className="size-4 fill-[#1E3CFF] text-[#1E3CFF]" />
                                <span>
                                    {ratingSummary.averageRating || "New"} from{" "}
                                    {ratingSummary.totalReviews} reviews
                                </span>
                            </div>
                        </div>

                        <p className="mt-4 text-[14.5px] leading-[1.6] text-[#475569]">
                            {product.shortDescription}
                        </p>

                        <div className="mt-5 flex items-baseline gap-3">
                            <span className="text-[32px] font-bold text-[#0D1025]">
                                ৳{finalPrice.toLocaleString()}
                            </span>
                            {hasDiscount && (
                                <>
                                    <span className="text-[16px] text-[#94A3B8] line-through">
                                        ৳{product.regularPrice.toLocaleString()}
                                    </span>
                                    <span className="text-[13px] font-semibold text-[#0D1025]">
                                        You save ৳{savings.toLocaleString()}
                                    </span>
                                </>
                            )}
                        </div>

                        <div className="mt-6 space-y-3">
                            <button
                                type="button"
                                disabled={buying}
                                onClick={handleBuyNow}
                                className={cn(
                                    buttonVariants({ size: "default" }),
                                    "h-11 w-full cursor-pointer rounded-none bg-[#1E3CFF] text-[14px] font-medium text-white hover:bg-[#1630D9]"
                                )}
                                style={{
                                    clipPath:
                                        "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))",
                                }}
                            >
                                {buying ? "Redirecting to Stripe..." : "Buy Now"}
                            </button>

                            <button
                                type="button"
                                onClick={handleAddToCart}
                                className={cn(
                                    buttonVariants({ variant: "outline" }),
                                    "h-11 w-full cursor-pointer rounded-none border-[#0D1025] bg-white text-[14px] font-semibold text-[#0D1025] hover:bg-[#F8FAFC]"
                                )}
                            >
                                {addedMsg ? "Added to Cart" : "Add to Cart"}
                            </button>
                        </div>

                        {!session?.user && (
                            <p className="mt-3 text-[12px] text-[#64748B]">
                                You need to log in before you pay. We bring you straight back here.
                            </p>
                        )}

                        <dl className="mt-6 space-y-3 border-t border-[#E2E8F0] pt-5 text-[13px]">
                            <div className="flex items-center justify-between">
                                <dt className="text-[#64748B]">File type</dt>
                                <dd className="font-semibold text-[#0D1025]">
                                    {product.fileType || "ZIP"}
                                </dd>
                            </div>
                            <div className="flex items-center justify-between">
                                <dt className="text-[#64748B]">File size</dt>
                                <dd className="font-semibold text-[#0D1025]">
                                    {product.fileSize || "—"}
                                </dd>
                            </div>
                            <div className="flex items-center justify-between">
                                <dt className="text-[#64748B]">Last updated</dt>
                                <dd className="font-semibold text-[#0D1025]">
                                    {new Date(product.updatedAt || product.createdAt).toLocaleDateString()}
                                </dd>
                            </div>
                        </dl>
                    </div>
                </div>
            </section>

            {/* About This Product */}
            <section className="w-full bg-[#F5F7FB] py-12">
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
                    <div className="lg:col-span-7">
                        <h2 className="text-[24px] font-bold text-[#0D1025]">
                            About this product
                        </h2>
                        <p className="mt-4 whitespace-pre-line text-[14.5px] leading-[1.7] text-[#334155]">
                            {product.fullDescription || product.shortDescription}
                        </p>

                        {product.tags && product.tags.length > 0 && (
                            <div className="mt-5 flex flex-wrap gap-2">
                                {product.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="bg-[#E2E8F0] px-3 py-1 text-[12px] font-medium text-[#1E293B]"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="lg:col-span-5">
                        <h3 className="text-[18px] font-bold text-[#0D1025]">What you get</h3>
                        <ul className="mt-4 space-y-3 text-[13.5px] text-[#334155]">
                            <li className="flex items-start gap-2.5">
                                <Check className="mt-0.5 size-4 shrink-0 text-[#1E3CFF]" />
                                <span>Instant private download after verified payment</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <Check className="mt-0.5 size-4 shrink-0 text-[#1E3CFF]" />
                                <span>Full {product.fileType || "ZIP"} package ({product.fileSize || "verified"})</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <Check className="mt-0.5 size-4 shrink-0 text-[#1E3CFF]" />
                                <span>Lifetime access in My Purchases</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Customer Reviews */}
            <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <h2 className="text-[24px] font-bold text-[#0D1025]">
                    Customer reviews
                </h2>

                <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12">
                    <div className="lg:col-span-4">
                        <div className="flex items-center gap-4">
                            <span className="text-[40px] font-bold text-[#0D1025]">
                                {ratingSummary.averageRating || "0.0"}
                            </span>
                            <div>
                                <div className="flex items-center gap-1">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <Star
                                            key={i}
                                            className="size-4 fill-[#1E3CFF] text-[#1E3CFF]"
                                        />
                                    ))}
                                </div>
                                <p className="mt-1 text-[12.5px] text-[#64748B]">
                                    {ratingSummary.totalReviews} verified reviews
                                </p>
                            </div>
                        </div>

                        <div className="mt-5 space-y-2.5">
                            {[5, 4, 3, 2, 1].map((star) => {
                                const count = ratingSummary.breakdown[star] || 0;
                                const pct =
                                    ratingSummary.totalReviews > 0
                                        ? Math.round((count / ratingSummary.totalReviews) * 100)
                                        : 0;
                                return (
                                    <div key={star} className="flex items-center gap-3 text-[12px]">
                                        <span className="w-10 text-[#475569]">{star} star</span>
                                        <div className="h-2 flex-1 bg-[#E2E8F0]">
                                            <div
                                                className="h-full bg-[#1E3CFF]"
                                                style={{ width: `${pct}%` }}
                                            />
                                        </div>
                                        <span className="w-6 text-right text-[#64748B]">{count}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="divide-y divide-[#E2E8F0] lg:col-span-8">
                        {reviews.length === 0 ? (
                            <p className="py-4 text-[13.5px] text-[#64748B]">
                                No reviews yet. Only customers who bought this product can review it.
                            </p>
                        ) : (
                            reviews.map((rev) => (
                                <div key={rev._id} className="py-4 first:pt-0">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-[13.5px] font-semibold text-[#0D1025]">
                                                {rev.buyerName}
                                            </p>
                                            <p className="text-[11.5px] text-[#64748B]">
                                                Verified buyer,{" "}
                                                {new Date(rev.createdAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-0.5">
                                            {Array.from({ length: 5 }).map((_, i) => (
                                                <Star
                                                    key={i}
                                                    className={cn(
                                                        "size-3.5",
                                                        i < rev.rating
                                                            ? "fill-[#1E3CFF] text-[#1E3CFF]"
                                                            : "fill-[#CBD5E1] text-[#CBD5E1]"
                                                    )}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                    <p className="mt-2.5 text-[13.5px] text-[#334155]">
                                        {rev.comment}
                                    </p>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </section>

            {/* More from Seller */}
            {moreFromSeller.length > 0 && (
                <section className="w-full bg-[#F5F7FB] py-12">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <h2 className="text-[24px] font-bold text-[#0D1025]">
                            More from {seller.storeName || product.sellerName}
                        </h2>
                        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {moreFromSeller.map((item) => (
                                <article
                                    key={item._id}
                                    className="flex flex-col border border-[#E2E8F0] bg-white"
                                >
                                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#EEF2FF]">
                                        {item.thumbnailUrl && (
                                            // eslint-disable-next-line @next/next/no-img-element
                                            <img
                                                src={item.thumbnailUrl}
                                                alt={item.name}
                                                className="h-full w-full object-cover"
                                            />
                                        )}
                                    </div>
                                    <div className="flex flex-1 flex-col p-4">
                                        <span className="text-[12px] text-[#64748B]">
                                            {item.category}
                                        </span>
                                        <h3 className="mt-1 text-[15px] font-semibold text-[#0D1025]">
                                            {item.name}
                                        </h3>
                                        <div className="mt-4 flex items-center justify-between">
                                            <span className="text-[15px] font-bold text-[#0D1025]">
                                                ৳{(item.discountPrice ?? item.regularPrice).toLocaleString()}
                                            </span>
                                            <Link
                                                href={`/products/${item._id}`}
                                                className={cn(
                                                    buttonVariants({ variant: "outline", size: "sm" }),
                                                    "h-8 rounded-none border-[#0D1025] px-3 text-[12px] font-medium text-[#0D1025]"
                                                )}
                                            >
                                                View Details
                                            </Link>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </main>
    );
}

