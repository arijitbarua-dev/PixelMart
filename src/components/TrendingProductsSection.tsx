"use client";

import Link from "next/link";
import { motion } from "motion/react";

const trendingItems = [
    {
        id: "pulse-dashboard",
        title: "Pulse dashboard UI kit",
        meta: "Kite Works, 438 sold",
        price: "৳3,200",
        bg: "#0D1326",
        thumb: (
            <svg viewBox="0 0 80 56" className="h-full w-full" aria-hidden="true">
                <rect x="6" y="6" width="68" height="44" fill="#141C38" />
                <rect x="12" y="12" width="16" height="8" fill="#1E3CFF" />
                <rect x="32" y="12" width="16" height="8" fill="#23305C" />
                {[0, 1, 2, 3, 4].map((i) => (
                    <rect
                        key={i}
                        x={14 + i * 7}
                        y={40 - i * 4}
                        width="4"
                        height={6 + i * 4}
                        fill={i === 4 ? "#FACC15" : "#2546FF"}
                    />
                ))}
                <circle cx="60" cy="34" r="8" fill="none" stroke="#38BDF8" strokeWidth="3" />
            </svg>
        ),
    },
    {
        id: "pixel-icon-set",
        title: "Pixel icon set, 480 icons",
        meta: "Mehnaz Draws, 391 sold",
        price: "৳800",
        bg: "#F8FAFC",
        thumb: (
            <svg viewBox="0 0 80 56" className="h-full w-full" aria-hidden="true">
                <rect x="10" y="10" width="14" height="14" fill="#0D1025" />
                <rect x="28" y="10" width="14" height="14" fill="#1E3CFF" />
                <rect x="46" y="10" width="14" height="14" fill="#0D1025" />
                <rect x="10" y="30" width="14" height="14" fill="#0D1025" />
                <rect x="28" y="30" width="14" height="14" fill="#0D1025" />
                <rect x="46" y="30" width="14" height="14" fill="#1E3CFF" />
            </svg>
        ),
    },
    {
        id: "express-auth",
        title: "Express auth starter",
        meta: "Stackbari, 356 sold",
        price: "৳1,200",
        bg: "#B8EBD0",
        thumb: (
            <svg viewBox="0 0 80 56" className="h-full w-full" aria-hidden="true">
                <rect x="8" y="8" width="44" height="40" fill="#0D1326" />
                <rect x="14" y="16" width="24" height="3" fill="#4ADE80" />
                <rect x="14" y="24" width="28" height="3" fill="#FACC15" />
                <rect x="14" y="32" width="20" height="3" fill="#93C5FD" />
                <rect x="48" y="24" width="22" height="18" fill="#1E3CFF" />
                <rect x="57" y="31" width="4" height="4" fill="#FFFFFF" />
            </svg>
        ),
    },
    {
        id: "dokan-storefront",
        title: "Dokan storefront template",
        meta: "Nodi Studio, 342 sold",
        price: "৳1,900",
        bg: "#DCE5FF",
        thumb: (
            <svg viewBox="0 0 80 56" className="h-full w-full" aria-hidden="true">
                <rect x="10" y="8" width="60" height="40" fill="#FFFFFF" stroke="#0D1025" strokeWidth="2" />
                <rect x="14" y="14" width="52" height="16" fill="#FACC15" />
                <rect x="14" y="34" width="14" height="10" fill="#D1FAE5" />
                <rect x="32" y="34" width="14" height="10" fill="#FCE7F3" />
                <rect x="50" y="34" width="16" height="10" fill="#E0E7FF" />
            </svg>
        ),
    },
];

export default function TrendingProductsSection() {
    return (
        <section className="w-full bg-[#F5F7FB] py-14 font-sans sm:py-16 lg:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <h2 className="text-[26px] font-bold tracking-[-0.02em] text-[#0D1025] sm:text-[32px]">
                    Trending now
                </h2>

                <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
                    {/* Left Featured Trending Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.35 }}
                        className="lg:col-span-6"
                    >
                        <Link
                            href="/products/rickshaw-pattern-tiles"
                            className="group flex h-full flex-col border border-[#E2E8F0] bg-white transition-shadow hover:shadow-md"
                        >
                            <div className="aspect-[4/3] w-full overflow-hidden bg-[#FF6B4A]">
                                {/* Pixel Rickshaw Pattern Tiles */}
                                <svg
                                    viewBox="0 0 320 240"
                                    className="h-full w-full transition-transform duration-300 group-hover:scale-[1.02]"
                                    aria-hidden="true"
                                >
                                    {[0, 1, 2].map((row) =>
                                        [0, 1, 2, 3].map((col) => {
                                            const isGreen = (row + col) % 2 === 1;
                                            const x = col * 80;
                                            const y = row * 80;
                                            return (
                                                <g key={`${row}-${col}`}>
                                                    <rect
                                                        x={x}
                                                        y={y}
                                                        width="80"
                                                        height="80"
                                                        fill={isGreen ? "#058C5A" : "#FF6347"}
                                                    />
                                                    <polygon
                                                        points={`${x + 40},${y + 8} ${x + 72},${y + 40} ${x + 40},${y + 72} ${x + 8},${y + 40}`}
                                                        fill={isGreen ? "#FDA4AF" : "#FACC15"}
                                                    />
                                                    <polygon
                                                        points={`${x + 40},${y + 20} ${x + 60},${y + 40} ${x + 40},${y + 60} ${x + 20},${y + 40}`}
                                                        fill={isGreen ? "#FACC15" : "#1E3CFF"}
                                                    />
                                                    <rect
                                                        x={x + 32}
                                                        y={y + 32}
                                                        width="16"
                                                        height="16"
                                                        fill={isGreen ? "#0D1025" : "#FFFFFF"}
                                                    />
                                                </g>
                                            );
                                        })
                                    )}
                                </svg>
                            </div>

                            <div className="flex items-center justify-between gap-4 p-5 sm:p-6">
                                <div>
                                    <h3 className="text-[18px] font-semibold tracking-[-0.01em] text-[#0D1025] group-hover:text-[#1E3CFF]">
                                        Rickshaw pattern tiles
                                    </h3>
                                    <p className="mt-1 text-[13px] text-[#64748B]">
                                        Graphics by Mehnaz Draws. 512 sold.
                                    </p>
                                </div>
                                <span className="shrink-0 text-[18px] font-bold text-[#0D1025]">
                                    ৳650
                                </span>
                            </div>
                        </Link>
                    </motion.div>

                    {/* Right Ranked List */}
                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.35, delay: 0.08 }}
                        className="lg:col-span-6"
                    >
                        <div className="flex h-full flex-col divide-y divide-[#E2E8F0] border border-[#E2E8F0] bg-white">
                            {trendingItems.map((item) => (
                                <Link
                                    key={item.id}
                                    href={`/products/${item.id}`}
                                    className="group flex flex-1 items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-[#F8FAFC] sm:px-6"
                                >
                                    <div className="flex min-w-0 items-center gap-4">
                                        <div
                                            className="h-14 w-20 shrink-0 overflow-hidden border border-[#E2E8F0]"
                                            style={{ backgroundColor: item.bg }}
                                        >
                                            {item.thumb}
                                        </div>
                                        <div className="min-w-0">
                                            <h3 className="truncate text-[15px] font-semibold text-[#0D1025] group-hover:text-[#1E3CFF]">
                                                {item.title}
                                            </h3>
                                            <p className="mt-0.5 truncate text-[12.5px] text-[#64748B]">
                                                {item.meta}
                                            </p>
                                        </div>
                                    </div>
                                    <span className="shrink-0 text-[14.5px] font-bold text-[#0D1025]">
                                        {item.price}
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
