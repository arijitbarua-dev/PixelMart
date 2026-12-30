"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";

const recentProducts = [
    {
        id: "folio-portfolio",
        category: "Website templates",
        title: "Folio portfolio template",
        creator: "Nodi Studio",
        price: "৳1,800",
        bg: "#C7BDFF",
        artwork: (
            <svg viewBox="0 0 260 160" className="h-full w-full" aria-hidden="true">
                <rect x="28" y="18" width="204" height="124" fill="#FFFFFF" stroke="#0D1025" strokeWidth="3" />
                <circle cx="38" cy="26" r="2.5" fill="#EF4444" />
                <circle cx="46" cy="26" r="2.5" fill="#F59E0B" />
                <circle cx="54" cy="26" r="2.5" fill="#10B981" />
                <rect x="42" y="42" width="84" height="12" fill="#0D1025" />
                <rect x="42" y="60" width="60" height="8" fill="#0D1025" />
                <rect x="42" y="74" width="70" height="4" fill="#94A3B8" />
                <rect x="42" y="82" width="52" height="4" fill="#94A3B8" />
                <rect x="42" y="92" width="32" height="8" fill="#1E3CFF" />
                <rect x="148" y="40" width="64" height="62" fill="#FBCFE8" />
                <rect x="166" y="48" width="28" height="28" fill="#C68B59" />
                <rect x="156" y="76" width="48" height="24" fill="#1E3CFF" />
                <rect x="42" y="110" width="52" height="24" fill="#FACC35" />
                <rect x="102" y="110" width="52" height="24" fill="#A7F3D0" />
                <rect x="162" y="110" width="50" height="24" fill="#FB7185" />
            </svg>
        ),
    },
    {
        id: "recipe-app-ui",
        category: "UI kits",
        title: "Recipe app UI kit",
        creator: "Kite Works",
        price: "৳1,680",
        oldPrice: "৳2,100",
        bg: "#FBCFE8",
        artwork: (
            <svg viewBox="0 0 260 160" className="h-full w-full" aria-hidden="true">
                <rect x="52" y="24" width="68" height="114" fill="#FFFFFF" stroke="#0D1025" strokeWidth="3" />
                <rect x="60" y="34" width="52" height="36" fill="#FACC35" />
                <circle cx="86" cy="52" r="10" fill="#FFFFFF" />
                <rect x="60" y="78" width="12" height="12" fill="#FB7185" />
                <rect x="76" y="80" width="32" height="5" fill="#475569" />
                <rect x="60" y="96" width="12" height="12" fill="#A7F3D0" />
                <rect x="76" y="98" width="26" height="5" fill="#475569" />
                <rect x="136" y="18" width="68" height="114" fill="#1E3CFF" stroke="#0D1025" strokeWidth="3" />
                <circle cx="170" cy="48" r="16" fill="#FF6347" />
                <rect x="148" y="74" width="44" height="6" fill="#FFFFFF" />
                <rect x="148" y="86" width="36" height="5" fill="#93C5FD" />
                <rect x="148" y="106" width="44" height="12" fill="#FACC35" />
            </svg>
        ),
    },
    {
        id: "social-post-templates",
        category: "Graphics",
        title: "Social post templates",
        creator: "Deckhouse",
        price: "৳560",
        oldPrice: "৳700",
        bg: "#FF6347",
        artwork: (
            <svg viewBox="0 0 260 160" className="h-full w-full" aria-hidden="true">
                <rect x="30" y="32" width="70" height="70" fill="#1E3CFF" />
                <rect x="44" y="46" width="32" height="20" fill="#FFFFFF" />
                <rect x="70" y="72" width="24" height="24" fill="#FACC35" />
                <rect x="114" y="18" width="74" height="74" fill="#FFFFFF" />
                <rect x="126" y="30" width="40" height="7" fill="#0D1025" />
                <rect x="126" y="42" width="30" height="5" fill="#0D1025" />
                <rect x="126" y="72" width="24" height="8" fill="#1E3CFF" />
                <rect x="150" y="76" width="72" height="72" fill="#FACC35" />
                <rect x="168" y="92" width="36" height="32" fill="#0D1025" />
            </svg>
        ),
    },
];

export default function RecentlyAddedProductsSection() {
    return (
        <section className="w-full bg-white py-14 font-sans sm:py-16 lg:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <h2 className="text-[26px] font-bold tracking-[-0.02em] text-[#0D1025] sm:text-[32px]">
                    Recently added
                </h2>

                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {recentProducts.map((product, index) => (
                        <motion.article
                            key={product.id}
                            initial={{ opacity: 0, y: 14 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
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
                                <div className="flex items-center justify-between gap-2 text-[12px]">
                                    <span className="text-[#64748B]">{product.category}</span>
                                    <span className="font-semibold text-[#0D1025]">New</span>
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
