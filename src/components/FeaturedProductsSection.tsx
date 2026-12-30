"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Star } from "lucide-react";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";

interface FeaturedProduct {
    id: string;
    category: string;
    title: string;
    creator: string;
    rating: string;
    price: string;
    oldPrice?: string;
    bg: string;
    artwork: React.ReactNode;
}

const featuredProducts: FeaturedProduct[] = [
    {
        id: "dokan-storefront",
        category: "Website templates",
        title: "Dokan storefront template",
        creator: "Nodi Studio",
        rating: "4.8",
        price: "৳1,900",
        oldPrice: "৳2,400",
        bg: "#DCE5FF",
        artwork: (
            <svg viewBox="0 0 260 160" className="h-full w-full" aria-hidden="true">
                <rect x="28" y="18" width="204" height="124" fill="#FFFFFF" stroke="#0D1025" strokeWidth="3" />
                <rect x="28" y="18" width="204" height="16" fill="#FFFFFF" />
                <circle cx="38" cy="26" r="2.5" fill="#EF4444" />
                <circle cx="46" cy="26" r="2.5" fill="#F59E0B" />
                <circle cx="54" cy="26" r="2.5" fill="#10B981" />
                <rect x="38" y="42" width="184" height="44" fill="#FACC15" />
                <rect x="48" y="50" width="76" height="6" fill="#0D1025" />
                <rect x="48" y="60" width="52" height="5" fill="#0D1025" />
                <rect x="48" y="71" width="32" height="9" fill="#1E3CFF" />
                <rect x="174" y="48" width="34" height="32" fill="#FB7185" />
                <rect x="38" y="94" width="40" height="38" fill="#D1FAE5" />
                <rect x="86" y="94" width="40" height="38" fill="#FCE7F3" />
                <rect x="134" y="94" width="40" height="38" fill="#E0E7FF" />
                <rect x="182" y="94" width="40" height="38" fill="#FEF3C7" />
            </svg>
        ),
    },
    {
        id: "pulse-dashboard",
        category: "UI kits",
        title: "Pulse dashboard UI kit",
        creator: "Kite Works",
        rating: "4.9",
        price: "৳3,200",
        bg: "#0D1326",
        artwork: (
            <svg viewBox="0 0 260 160" className="h-full w-full" aria-hidden="true">
                <rect x="24" y="18" width="212" height="124" fill="#141C38" stroke="#23305C" strokeWidth="2" />
                <rect x="34" y="28" width="22" height="104" fill="#1B2547" />
                <rect x="64" y="28" width="48" height="24" fill="#1E3CFF" />
                <rect x="120" y="28" width="48" height="24" fill="#1E294E" />
                <rect x="176" y="28" width="48" height="24" fill="#1E294E" />
                <rect x="64" y="62" width="104" height="70" fill="#111830" />
                {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                    <rect
                        key={i}
                        x={72 + i * 13}
                        y={114 - i * 7}
                        width="8"
                        height={12 + i * 7}
                        fill={i === 6 ? "#FACC15" : "#2546FF"}
                    />
                ))}
                <circle cx="200" cy="84" r="18" fill="none" stroke="#38BDF8" strokeWidth="7" strokeDasharray="70 40" />
                <rect x="178" y="114" width="44" height="5" fill="#4ADE80" />
                <rect x="178" y="123" width="32" height="5" fill="#FACC15" />
            </svg>
        ),
    },
    {
        id: "express-auth",
        category: "Source code",
        title: "Express auth starter",
        creator: "Stackbari",
        rating: "4.7",
        price: "৳1,200",
        oldPrice: "৳1,500",
        bg: "#B8EBD0",
        artwork: (
            <svg viewBox="0 0 260 160" className="h-full w-full" aria-hidden="true">
                <rect x="24" y="22" width="168" height="114" fill="#0D1326" />
                <circle cx="34" cy="31" r="2.5" fill="#EF4444" />
                <circle cx="42" cy="31" r="2.5" fill="#F59E0B" />
                <circle cx="50" cy="31" r="2.5" fill="#10B981" />
                <rect x="34" y="46" width="54" height="5" fill="#94A3B8" />
                <rect x="44" y="58" width="76" height="5" fill="#4ADE80" />
                <rect x="44" y="70" width="60" height="5" fill="#FACC15" />
                <rect x="44" y="82" width="84" height="5" fill="#93C5FD" />
                <rect x="34" y="96" width="48" height="5" fill="#F472B6" />
                <rect x="44" y="108" width="66" height="5" fill="#CBD5E1" />
                <rect x="178" y="52" width="44" height="28" fill="none" stroke="#FACC15" strokeWidth="7" />
                <rect x="166" y="76" width="68" height="50" fill="#1E3CFF" />
                <rect x="194" y="95" width="12" height="12" fill="#FFFFFF" />
            </svg>
        ),
    },
    {
        id: "monsoon-illustrations",
        category: "Illustrations",
        title: "Monsoon illustration pack",
        creator: "Mehnaz Draws",
        rating: "4.9",
        price: "৳1,100",
        bg: "#1E3CFF",
        artwork: (
            <svg viewBox="0 0 260 160" className="h-full w-full" aria-hidden="true">
                <rect x="64" y="24" width="132" height="20" fill="#FFFFFF" />
                <rect x="82" y="12" width="96" height="16" fill="#FFFFFF" />
                <rect x="78" y="64" width="104" height="24" fill="#F97316" />
                <rect x="92" y="54" width="76" height="14" fill="#FB923C" />
                <rect x="126" y="88" width="8" height="34" fill="#0D1025" />
                <rect x="114" y="116" width="16" height="6" fill="#0D1025" />
                <rect x="0" y="136" width="260" height="24" fill="#1329B5" />
                <rect x="42" y="62" width="3" height="12" fill="#93C5FD" />
                <rect x="212" y="56" width="3" height="12" fill="#93C5FD" />
                <rect x="52" y="102" width="3" height="12" fill="#93C5FD" />
                <rect x="202" y="98" width="3" height="12" fill="#93C5FD" />
            </svg>
        ),
    },
    {
        id: "investor-pitch-deck",
        category: "Presentations",
        title: "Investor pitch deck",
        creator: "Deckhouse",
        rating: "4.6",
        price: "৳760",
        oldPrice: "৳950",
        bg: "#FACC35",
        artwork: (
            <svg viewBox="0 0 260 160" className="h-full w-full" aria-hidden="true">
                <rect x="52" y="20" width="166" height="98" fill="#EAB308" />
                <rect x="36" y="34" width="168" height="102" fill="#FFFFFF" stroke="#0D1025" strokeWidth="3" />
                <rect x="50" y="48" width="62" height="8" fill="#0D1025" />
                <rect x="50" y="62" width="44" height="5" fill="#94A3B8" />
                <rect x="50" y="72" width="52" height="5" fill="#94A3B8" />
                <rect x="50" y="112" width="28" height="8" fill="#1E3CFF" />
                {[0, 1, 2, 3, 4].map((i) => (
                    <rect
                        key={i}
                        x={132 + i * 12}
                        y={110 - i * 11}
                        width="8"
                        height={14 + i * 11}
                        fill={i === 4 ? "#F97316" : "#1E3CFF"}
                    />
                ))}
            </svg>
        ),
    },
    {
        id: "freelance-handbook",
        category: "E-books",
        title: "Freelance pricing handbook",
        creator: "Nodi Studio",
        rating: "4.8",
        price: "৳450",
        bg: "#FAD2C4",
        artwork: (
            <svg viewBox="0 0 260 160" className="h-full w-full" aria-hidden="true">
                <rect x="86" y="16" width="88" height="128" fill="#0D1025" />
                <rect x="80" y="16" width="88" height="128" fill="#F25435" />
                <rect x="96" y="28" width="56" height="6" fill="#FFFFFF" />
                <rect x="96" y="40" width="42" height="5" fill="#FFFFFF" />
                <circle cx="124" cy="84" r="24" fill="#FACC35" />
                <path
                    d="M124 70v28M132 76h-12a5 5 0 000 10h8a5 5 0 010 10h-12"
                    stroke="#0D1025"
                    strokeWidth="4.5"
                    fill="none"
                />
                <rect x="40" y="42" width="12" height="12" fill="#F25435" />
                <rect x="54" y="56" width="12" height="12" fill="#F25435" />
                <rect x="206" y="102" width="10" height="10" fill="#FACC35" />
                <rect x="194" y="114" width="10" height="10" fill="#FACC35" />
            </svg>
        ),
    },
];

export default function FeaturedProductsSection() {
    return (
        <section className="w-full bg-white py-14 font-sans sm:py-16 lg:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex items-center justify-between gap-4">
                    <h2 className="text-[26px] font-bold tracking-[-0.02em] text-[#0D1025] sm:text-[32px]">
                        Featured products
                    </h2>
                    <Link
                        href="/products"
                        className="text-[13.5px] font-medium text-[#1E3CFF] underline underline-offset-4 transition-colors hover:text-[#1630D9]"
                    >
                        See all products
                    </Link>
                </div>

                {/* 3x2 Product Grid */}
                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {featuredProducts.map((product, index) => (
                        <motion.article
                            key={product.id}
                            initial={{ opacity: 0, y: 14 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.3, delay: index * 0.04 }}
                            whileHover={{ y: -3 }}
                            className="flex flex-col border border-[#E2E8F0] bg-white transition-shadow hover:shadow-md"
                        >
                            {/* Thumbnail */}
                            <div
                                className="aspect-[16/10] w-full overflow-hidden"
                                style={{ backgroundColor: product.bg }}
                            >
                                {product.artwork}
                            </div>

                            {/* Body */}
                            <div className="flex flex-1 flex-col p-5">
                                <div className="flex items-center justify-between gap-2 text-[12px] text-[#64748B]">
                                    <span>{product.category}</span>
                                    <span className="inline-flex items-center gap-1 font-semibold text-[#0D1025]">
                                        <Star className="size-3.5 fill-[#1E3CFF] text-[#1E3CFF]" />
                                        {product.rating}
                                    </span>
                                </div>

                                <h3 className="mt-1.5 text-[16px] font-semibold tracking-[-0.01em] text-[#0D1025]">
                                    {product.title}
                                </h3>
                                <p className="mt-1 text-[12.5px] text-[#64748B]">
                                    By {product.creator}
                                </p>

                                <div className="mt-5 flex items-center justify-between gap-3 pt-1">
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-[16px] font-bold text-[#0D1025]">
                                            {product.price}
                                        </span>
                                        {product.oldPrice && (
                                            <span className="text-[12.5px] text-[#94A3B8] line-through">
                                                {product.oldPrice}
                                            </span>
                                        )}
                                    </div>

                                    <Link
                                        href={`/products/${product.id}`}
                                        className={cn(
                                            buttonVariants({ variant: "outline", size: "sm" }),
                                            "h-8 rounded-none border-[#0D1025] px-3.5 text-[12.5px] font-medium text-[#0D1025] hover:bg-[#0D1025] hover:text-white"
                                        )}
                                    >
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
