"use client";

import Link from "next/link";
import { motion } from "motion/react";

const creators = [
    {
        id: "nodi-studio",
        name: "Nodi Studio",
        productsCount: "24 products",
        bg: "#FACC35",
        hair: "#0D1025",
        shirt: "#1E3CFF",
        skin: "#C68B59",
        beard: false,
        hijab: false,
    },
    {
        id: "mehnaz-draws",
        name: "Mehnaz Draws",
        productsCount: "31 products",
        bg: "#1E3CFF",
        hair: "#F9A8D4",
        shirt: "#FACC35",
        skin: "#D29B6C",
        beard: false,
        hijab: true,
    },
    {
        id: "stackbari",
        name: "Stackbari",
        productsCount: "12 products",
        bg: "#C7D8FF",
        hair: "#271C15",
        shirt: "#FF6347",
        skin: "#B57B4C",
        beard: true,
        hijab: false,
    },
    {
        id: "kite-works",
        name: "Kite Works",
        productsCount: "18 products",
        bg: "#B8EBD0",
        hair: "#0D1025",
        shirt: "#0D1025",
        skin: "#C68B59",
        beard: false,
        hijab: false,
    },
];

export default function FeaturedCreatorsSection() {
    return (
        <section className="w-full bg-white py-14 font-sans sm:py-16 lg:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <h2 className="text-[26px] font-bold tracking-[-0.02em] text-[#0D1025] sm:text-[32px]">
                    Featured creators
                </h2>

                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {creators.map((creator, index) => (
                        <motion.div
                            key={creator.id}
                            initial={{ opacity: 0, y: 14 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
                            whileHover={{ y: -3 }}
                        >
                            <Link
                                href={`/creators/${creator.id}`}
                                className="group block border border-[#E2E8F0] bg-white transition-shadow hover:shadow-md"
                            >
                                {/* Pixel Avatar */}
                                <div
                                    className="aspect-square w-full overflow-hidden"
                                    style={{ backgroundColor: creator.bg }}
                                >
                                    <svg
                                        viewBox="0 0 120 120"
                                        className="h-full w-full"
                                        aria-hidden="true"
                                    >
                                        {/* Hair / Hijab */}
                                        <rect x="28" y="14" width="64" height="68" fill={creator.hair} />
                                        <rect x="20" y="26" width="80" height="58" fill={creator.hair} />
                                        {creator.hijab && (
                                            <rect x="16" y="42" width="88" height="64" fill={creator.hair} />
                                        )}
                                        {/* Face */}
                                        <rect x="36" y="34" width="48" height="44" fill={creator.skin} />
                                        {/* Eyes */}
                                        <rect x="44" y="48" width="8" height="8" fill="#0D1025" />
                                        <rect x="68" y="48" width="8" height="8" fill="#0D1025" />
                                        {/* Beard */}
                                        {creator.beard && (
                                            <rect x="36" y="64" width="48" height="20" fill={creator.hair} />
                                        )}
                                        {/* Mouth */}
                                        <rect x="52" y="64" width="16" height="7" fill="#A04A32" />
                                        {/* Neck & Shoulders */}
                                        <rect x="48" y="78" width="24" height="16" fill={creator.skin} />
                                        <rect x="20" y="96" width="80" height="24" fill={creator.shirt} />
                                        <rect x="32" y="90" width="56" height="12" fill={creator.shirt} />
                                    </svg>
                                </div>

                                {/* Creator Info */}
                                <div className="p-4 sm:p-5">
                                    <h3 className="text-[15.5px] font-semibold text-[#0D1025] group-hover:text-[#1E3CFF]">
                                        {creator.name}
                                    </h3>
                                    <p className="mt-1 text-[12.5px] text-[#64748B]">
                                        {creator.productsCount}
                                    </p>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
