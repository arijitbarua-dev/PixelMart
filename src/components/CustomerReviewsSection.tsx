"use client";

import { motion } from "motion/react";
import { Star } from "lucide-react";

const reviews = [
    {
        id: "review-1",
        name: "Tanvir Ahmed",
        role: "Frontend Developer",
        product: "Pulse dashboard UI kit",
        rating: 5,
        comment:
            "Clean Figma components and well-structured tokens. Saved our team nearly two weeks of dashboard layout work.",
        avatarBg: "#DCE5FF",
    },
    {
        id: "review-2",
        name: "Sadia Rahman",
        role: "Product Designer",
        product: "Monsoon illustration pack",
        rating: 5,
        comment:
            "Instant download right after checkout, and every illustration came in crisp SVG and PNG formats ready for web.",
        avatarBg: "#FACC35",
    },
    {
        id: "review-3",
        name: "Rafiq Hasan",
        role: "Indie Founder",
        product: "Express auth starter",
        rating: 5,
        comment:
            "Exactly what I needed to launch fast. The code is readable, well-documented, and easy to extend.",
        avatarBg: "#B8EBD0",
    },
];

export default function CustomerReviewsSection() {
    return (
        <section className="w-full bg-[#F5F7FB] py-14 font-sans sm:py-16 lg:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="max-w-xl">
                    <h2 className="text-[26px] font-bold tracking-[-0.02em] text-[#0D1025] sm:text-[32px]">
                        Customer reviews
                    </h2>
                    <p className="mt-2.5 text-[14px] leading-[1.6] text-[#4B5565]">
                        Verified feedback from buyers who downloaded templates, UI kits, and
                        code on PixelMart.
                    </p>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                    {reviews.map((review, index) => (
                        <motion.article
                            key={review.id}
                            initial={{ opacity: 0, y: 14 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
                            className="flex flex-col justify-between border border-[#E2E8F0] bg-white p-6"
                        >
                            <div>
                                <div className="flex items-center gap-1">
                                    {Array.from({ length: review.rating }).map((_, i) => (
                                        <Star
                                            key={i}
                                            className="size-4 fill-[#1E3CFF] text-[#1E3CFF]"
                                        />
                                    ))}
                                </div>

                                <p className="mt-4 text-[14px] leading-[1.65] text-[#1E293B]">
                                    &ldquo;{review.comment}&rdquo;
                                </p>
                            </div>

                            <div className="mt-6 flex items-center gap-3 border-t border-[#E2E8F0] pt-4">
                                <div
                                    className="flex size-10 shrink-0 items-center justify-center text-[13px] font-bold text-[#0D1025]"
                                    style={{ backgroundColor: review.avatarBg }}
                                >
                                    {review.name
                                        .split(" ")
                                        .map((n) => n[0])
                                        .join("")}
                                </div>
                                <div className="min-w-0">
                                    <p className="truncate text-[14px] font-semibold text-[#0D1025]">
                                        {review.name}
                                    </p>
                                    <p className="truncate text-[12px] text-[#64748B]">
                                        {review.role} · {review.product}
                                    </p>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
