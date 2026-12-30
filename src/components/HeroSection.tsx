"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { cn } from "cn";
import { Button, buttonVariants } from "@/components/ui/button";

export default function HeroSection() {
    const [query, setQuery] = useState("");
    const router = useRouter();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = query.trim();
        router.push(trimmed ? `/products?q=${encodeURIComponent(trimmed)}` : "/products");
    };

    return (
        <section className="w-full bg-[#F5F7FB] font-sans">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
                {/* Left Content */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="lg:col-span-6"
                >
                    <h1 className="text-[36px] leading-[1.1] font-bold tracking-[-0.03em] text-[#0D1025] sm:text-[46px] lg:text-[52px]">
                        Templates, kits and code you can download today
                    </h1>

                    <p className="mt-5 max-w-xl text-[15px] leading-[1.6] text-[#4B5565] sm:text-[16px]">
                        Independent creators publish digital products here. We review each
                        one, you pay once, and the files are yours to download securely.
                    </p>

                    {/* Search Bar */}
                    <form
                        onSubmit={handleSearch}
                        className="mt-7 flex max-w-xl items-center border border-[#0D1025] bg-white p-1.5"
                    >
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search by product, creator, software or type"
                            aria-label="Search digital products"
                            className="h-10 min-w-0 flex-1 bg-transparent px-3 text-[13.5px] text-[#0D1025] placeholder:text-[#6B7280] focus:outline-none sm:text-[14px]"
                        />
                        <Button
                            type="submit"
                            className="h-10 shrink-0 rounded-none bg-[#0D1025] px-5 text-[13.5px] font-medium text-white hover:bg-[#1C2143] sm:px-6"
                        >
                            Search
                        </Button>
                    </form>

                    {/* CTA Row */}
                    <div className="mt-6 flex flex-wrap items-center gap-6">
                        <Link
                            href="/products"
                            className={cn(
                                buttonVariants({ size: "default" }),
                                "h-11 rounded-none bg-[#1E3CFF] px-6 text-[14px] font-medium tracking-[-0.01em] text-white hover:bg-[#1630D9]"
                            )}
                            style={{
                                clipPath:
                                    "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))",
                            }}
                        >
                            Explore Products
                        </Link>

                        <Link
                            href="/become-a-seller"
                            className="text-[14px] font-semibold text-[#0D1025] underline underline-offset-4 transition-colors hover:text-[#1E3CFF]"
                        >
                            Sell your own work
                        </Link>
                    </div>
                </motion.div>

                {/* Right Banner Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
                    className="lg:col-span-6"
                >
                    <div className="relative mx-auto max-w-lg overflow-hidden border border-[#E2E8F0] bg-[#0D1025] shadow-sm lg:max-w-none">
                        <Image
                            src="/banner.jpg"
                            alt="PixelMart digital products showcase"
                            width={600}
                            height={600}
                            priority
                            className="h-auto w-full object-cover"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
