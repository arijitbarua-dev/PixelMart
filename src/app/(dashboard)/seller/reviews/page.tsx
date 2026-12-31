"use client";

import { useMemo, useState } from "react";
import { Star } from "lucide-react";
import { cn } from "cn";

const reviewItems = [
    {
        id: "r1",
        product: "Dokan storefront template",
        productBg: "#DCE5FF",
        reviewer: "Arif Hossain",
        reviewerBg: "#E0E7FF",
        date: "20 Dec 2026",
        rating: 5,
        comment:
            "I had a bakery site running in two evenings. Checkout was the part I was dreading and it was already done.",
    },
    {
        id: "r2",
        product: "Dokan storefront template",
        productBg: "#DCE5FF",
        reviewer: "Rumana Akter",
        reviewerBg: "#DCFCE7",
        date: "11 Dec 2026",
        rating: 5,
        comment:
            "Clean folder structure and the Bangla text file saved me a lot of typing.",
    },
    {
        id: "r3",
        product: "Freelance pricing handbook",
        productBg: "#FAD2C4",
        reviewer: "Tanvir Ahmed",
        reviewerBg: "#FEF3C7",
        date: "8 Dec 2026",
        rating: 5,
        comment:
            "Short and practical. I used the quote template on my very next client call.",
    },
    {
        id: "r4",
        product: "Folio portfolio template",
        productBg: "#C7BDFF",
        reviewer: "Nusrat Jahan",
        reviewerBg: "#FCE7F3",
        date: "1 Dec 2026",
        rating: 3,
        comment:
            "Looks great on desktop. The menu needed some work on my phone.",
    },
];

export default function SellerReviews() {
    const [productFilter, setProductFilter] = useState("All");
    const [ratingFilter, setRatingFilter] = useState("All");

    const filtered = useMemo(() => {
        return reviewItems.filter((item) => {
            const matchesProduct =
                productFilter === "All" || item.product === productFilter;
            const matchesRating =
                ratingFilter === "All" || item.rating === Number(ratingFilter);
            return matchesProduct && matchesRating;
        });
    }, [productFilter, ratingFilter]);

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                Reviews
            </h1>

            <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                {/* Filter Row */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                    <div className="sm:col-span-9">
                        <label className="block text-[12.5px] font-medium text-[#0D1025]">
                            Product
                        </label>
                        <select
                            value={productFilter}
                            onChange={(e) => setProductFilter(e.target.value)}
                            className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                        >
                            <option value="All">All products</option>
                            <option value="Dokan storefront template">
                                Dokan storefront template
                            </option>
                            <option value="Freelance pricing handbook">
                                Freelance pricing handbook
                            </option>
                            <option value="Folio portfolio template">
                                Folio portfolio template
                            </option>
                        </select>
                    </div>

                    <div className="sm:col-span-3">
                        <label className="block text-[12.5px] font-medium text-[#0D1025]">
                            Rating
                        </label>
                        <select
                            value={ratingFilter}
                            onChange={(e) => setRatingFilter(e.target.value)}
                            className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                        >
                            <option value="All">All ratings</option>
                            <option value="5">5 stars</option>
                            <option value="4">4 stars</option>
                            <option value="3">3 stars</option>
                        </select>
                    </div>
                </div>

                {/* Reviews List */}
                <div className="mt-6 divide-y divide-[#E2E8F0]">
                    {filtered.map((item) => (
                        <div
                            key={item.id}
                            className="grid grid-cols-1 gap-4 py-5 md:grid-cols-12"
                        >
                            <div className="space-y-3 md:col-span-4">
                                <div className="flex items-center gap-3">
                                    <div
                                        className="h-9 w-12 shrink-0 border border-[#E2E8F0]"
                                        style={{ backgroundColor: item.productBg }}
                                    />
                                    <p className="text-[13.5px] font-semibold text-[#0D1025]">
                                        {item.product}
                                    </p>
                                </div>

                                <div className="flex items-center gap-2.5">
                                    <div
                                        className="flex size-8 shrink-0 items-center justify-center text-[11px] font-bold text-[#0D1025]"
                                        style={{ backgroundColor: item.reviewerBg }}
                                    >
                                        {item.reviewer
                                            .split(" ")
                                            .map((p) => p[0])
                                            .join("")}
                                    </div>
                                    <div>
                                        <p className="text-[12.5px] font-semibold text-[#0D1025]">
                                            {item.reviewer}
                                        </p>
                                        <p className="text-[11.5px] text-[#64748B]">
                                            {item.date}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="md:col-span-8">
                                <div className="flex items-center gap-1">
                                    {Array.from({ length: 5 }).map((_, idx) => (
                                        <Star
                                            key={idx}
                                            className={cn(
                                                "size-4",
                                                idx < item.rating
                                                    ? "fill-[#1E3CFF] text-[#1E3CFF]"
                                                    : "fill-[#CBD5E1] text-[#CBD5E1]"
                                            )}
                                        />
                                    ))}
                                </div>
                                <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#1E293B]">
                                    {item.comment}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <p className="mt-3 text-[12px] text-[#64748B]">
                    You can read reviews here. Only the customer who wrote a review can change it.
                </p>

                {/* Pagination */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-4 text-[12.5px] text-[#64748B]">
                    <span>Showing 1 to {filtered.length} of 412 reviews</span>
                    <div className="flex items-center gap-1.5">
                        <button type="button" className="border border-[#E2E8F0] px-3 py-1.5 text-[#94A3B8]">
                            Previous
                        </button>
                        <button type="button" className="bg-[#0D1025] px-3 py-1.5 font-semibold text-white">
                            1
                        </button>
                        <button type="button" className="border border-[#E2E8F0] px-3 py-1.5 text-[#0D1025]">
                            2
                        </button>
                        <button type="button" className="border border-[#E2E8F0] px-3 py-1.5 text-[#0D1025]">
                            3
                        </button>
                        <span className="px-1.5">...</span>
                        <button type="button" className="border border-[#E2E8F0] px-3 py-1.5 text-[#0D1025]">
                            103
                        </button>
                        <button type="button" className="border border-[#E2E8F0] px-3 py-1.5 text-[#0D1025]">
                            Next
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}
