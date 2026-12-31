"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, Star } from "lucide-react";
import { cn } from "cn";
import {
    getPublicProductsAction,
    type PublicProduct,
} from "@/lib/actions/product.actions";
import { Button, buttonVariants } from "@/components/ui/button";

const CATEGORIES = [
    "Website templates",
    "UI kits",
    "Source code",
    "Graphics",
    "Illustrations",
    "E-books",
    "Presentations",
];

const FILE_TYPES = ["ZIP", "FIG", "SVG", "PSD", "PPTX", "PDF"];

function ExploreProductsContent() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const qParam = searchParams.get("q") || "";
    const catParam = searchParams.get("category")
        ? searchParams.get("category")!.split(",").filter(Boolean)
        : [];
    const minParam = searchParams.get("minPrice") || "";
    const maxParam = searchParams.get("maxPrice") || "";
    const ratingParam = searchParams.get("rating") || "";
    const fileParam = searchParams.get("fileType")
        ? searchParams.get("fileType")!.split(",").filter(Boolean)
        : [];
    const sortParam = searchParams.get("sort") || "recent";
    const pageParam = Math.max(1, Number(searchParams.get("page")) || 1);

    const [searchInput, setSearchInput] = useState(qParam);
    const [minInput, setMinInput] = useState(minParam);
    const [maxInput, setMaxInput] = useState(maxParam);

    const [items, setItems] = useState<PublicProduct[]>([]);
    const [total, setTotal] = useState(0);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const updateUrl = (updates: Record<string, string | null>) => {
        const next = new URLSearchParams(searchParams.toString());
        for (const [key, val] of Object.entries(updates)) {
            if (!val) {
                next.delete(key);
            } else {
                next.set(key, val);
            }
        }
        if (!("page" in updates)) {
            next.delete("page");
        }
        const qs = next.toString();
        router.push(qs ? `/products?${qs}` : "/products");
    };

    useEffect(() => {
        let active = true;
        getPublicProductsAction({
            q: qParam,
            category: catParam,
            minPrice: minParam,
            maxPrice: maxParam,
            rating: ratingParam,
            fileType: fileParam,
            sort: sortParam,
            page: pageParam,
        })
            .then((res) => {
                if (!active) return;
                setItems(res.items);
                setTotal(res.total);
                setTotalPages(res.totalPages);
                setError("");
            })
            .catch((err) => {
                if (active) setError(err instanceof Error ? err.message : "Failed to load products");
            })
            .finally(() => {
                if (active) setLoading(false);
            });
        return () => {
            active = false;
        };
    }, [qParam, catParam.join(","), minParam, maxParam, ratingParam, fileParam.join(","), sortParam, pageParam]); // eslint-disable-line react-hooks/exhaustive-deps

    const toggleCategory = (cat: string) => {
        const next = catParam.includes(cat)
            ? catParam.filter((c) => c !== cat)
            : [...catParam, cat];
        updateUrl({ category: next.length ? next.join(",") : null });
    };

    const toggleFileType = (ft: string) => {
        const next = fileParam.includes(ft)
            ? fileParam.filter((f) => f !== ft)
            : [...fileParam, ft];
        updateUrl({ fileType: next.length ? next.join(",") : null });
    };

    const clearFilters = () => {
        setSearchInput("");
        setMinInput("");
        setMaxInput("");
        router.push("/products");
    };

    return (
        <main className="min-h-screen w-full bg-white font-sans">
            {/* Top Search Header */}
            <section className="border-b border-[#E2E8F0] bg-[#F5F7FB] py-8">
                <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
                    <h1 className="text-[32px] font-bold tracking-[-0.02em] text-[#0D1025] sm:text-[36px]">
                        Explore products
                    </h1>

                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            updateUrl({ q: searchInput.trim() || null });
                        }}
                        className="flex w-full max-w-xl items-center border border-[#0D1025] bg-white p-1.5"
                    >
                        <input
                            type="text"
                            value={searchInput}
                            onChange={(e) => setSearchInput(e.target.value)}
                            placeholder="Search by name, description or tag"
                            className="h-10 min-w-0 flex-1 bg-transparent px-3 text-[14px] text-[#0D1025] placeholder:text-[#64748B] focus:outline-none"
                        />
                        <Button
                            type="submit"
                            className="h-10 shrink-0 rounded-none bg-[#0D1025] px-5 text-[13.5px] font-medium text-white hover:bg-[#1C2143]"
                        >
                            Search
                        </Button>
                    </form>
                </div>
            </section>

            {/* Body: Left Sidebar + Right Grid */}
            <section className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:px-8">
                {/* Left Filter Sidebar */}
                <aside className="space-y-6 lg:col-span-3">
                    <div>
                        <h2 className="text-[13.5px] font-semibold text-[#0D1025]">
                            Category
                        </h2>
                        <div className="mt-3 space-y-2.5">
                            {CATEGORIES.map((cat) => (
                                <label
                                    key={cat}
                                    className="flex cursor-pointer items-center gap-2.5 text-[13px] text-[#1E293B]"
                                >
                                    <input
                                        type="checkbox"
                                        checked={catParam.includes(cat)}
                                        onChange={() => toggleCategory(cat)}
                                        className="size-4 accent-[#1E3CFF]"
                                    />
                                    <span>{cat}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="border-t border-[#E2E8F0] pt-5">
                        <h2 className="text-[13.5px] font-semibold text-[#0D1025]">Price</h2>
                        <div className="mt-3 grid grid-cols-2 gap-3">
                            <div>
                                <label className="block text-[11.5px] text-[#64748B]">
                                    Minimum
                                </label>
                                <input
                                    type="number"
                                    value={minInput}
                                    onChange={(e) => setMinInput(e.target.value)}
                                    onBlur={() => updateUrl({ minPrice: minInput || null })}
                                    placeholder="৳0"
                                    className="mt-1 h-9 w-full border border-[#CBD5E1] px-2.5 text-[13px] text-[#0D1025]"
                                />
                            </div>
                            <div>
                                <label className="block text-[11.5px] text-[#64748B]">
                                    Maximum
                                </label>
                                <input
                                    type="number"
                                    value={maxInput}
                                    onChange={(e) => setMaxInput(e.target.value)}
                                    onBlur={() => updateUrl({ maxPrice: maxInput || null })}
                                    placeholder="৳5,000"
                                    className="mt-1 h-9 w-full border border-[#CBD5E1] px-2.5 text-[13px] text-[#0D1025]"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-[#E2E8F0] pt-5">
                        <h2 className="text-[13.5px] font-semibold text-[#0D1025]">Rating</h2>
                        <div className="mt-3 space-y-2.5 text-[13px] text-[#1E293B]">
                            {[
                                { label: "Any rating", val: "" },
                                { label: "4 and up", val: "4" },
                                { label: "4.8 and up", val: "4.8" },
                            ].map((opt) => (
                                <label
                                    key={opt.label}
                                    className="flex cursor-pointer items-center gap-2.5"
                                >
                                    <input
                                        type="radio"
                                        name="rating"
                                        checked={ratingParam === opt.val}
                                        onChange={() => updateUrl({ rating: opt.val || null })}
                                        className="accent-[#1E3CFF]"
                                    />
                                    <span>{opt.label}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="border-t border-[#E2E8F0] pt-5">
                        <h2 className="text-[13.5px] font-semibold text-[#0D1025]">
                            File type
                        </h2>
                        <div className="mt-3 space-y-2.5">
                            {FILE_TYPES.map((ft) => (
                                <label
                                    key={ft}
                                    className="flex cursor-pointer items-center gap-2.5 text-[13px] text-[#1E293B]"
                                >
                                    <input
                                        type="checkbox"
                                        checked={fileParam.includes(ft)}
                                        onChange={() => toggleFileType(ft)}
                                        className="size-4 accent-[#1E3CFF]"
                                    />
                                    <span>{ft}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={clearFilters}
                        className={cn(
                            buttonVariants({ variant: "outline" }),
                            "h-10 w-full cursor-pointer rounded-none border-[#0D1025] bg-white text-[13px] font-medium text-[#0D1025] hover:bg-[#0D1025] hover:text-white"
                        )}
                    >
                        Clear filters
                    </button>
                </aside>

                {/* Right Results */}
                <div className="lg:col-span-9">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <p className="text-[13px] font-semibold text-[#0D1025]">
                            {total} products
                        </p>

                        <div className="flex items-center gap-2.5">
                            <span className="text-[12.5px] text-[#64748B]">Sort by</span>
                            <select
                                value={sortParam}
                                onChange={(e) => updateUrl({ sort: e.target.value })}
                                className="h-9 border border-[#CBD5E1] bg-white px-3 text-[13px] text-[#0D1025]"
                            >
                                <option value="recent">Recently added</option>
                                <option value="popular">Best selling</option>
                                <option value="rating">Highest rated</option>
                                <option value="price_asc">Price: low to high</option>
                                <option value="price_desc">Price: high to low</option>
                            </select>
                        </div>
                    </div>

                    {error && (
                        <div className="mt-4 border border-[#FECACA] bg-[#FEF2F2] p-4 text-[13px] text-[#B91C1C]">
                            {error}
                        </div>
                    )}

                    {loading ? (
                        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {Array.from({ length: 6 }).map((_, i) => (
                                <div key={i} className="h-72 animate-pulse bg-slate-100" />
                            ))}
                        </div>
                    ) : items.length === 0 ? (
                        /* No results empty state matching sample UI */
                        <div className="mt-6 flex flex-col items-center justify-center border border-[#E2E8F0] bg-white px-6 py-20 text-center">
                            <div className="flex size-14 items-center justify-center bg-[#EEF2FF] text-[#1E3CFF]">
                                <Search className="size-7" />
                            </div>
                            <h2 className="mt-5 text-[22px] font-bold text-[#0D1025]">
                                No products match
                            </h2>
                            <p className="mt-2 max-w-md text-[13.5px] text-[#64748B]">
                                Try a shorter search, a wider price range or fewer filters.
                            </p>
                            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                                <button
                                    type="button"
                                    onClick={clearFilters}
                                    className={cn(
                                        buttonVariants({ size: "default" }),
                                        "h-10 cursor-pointer rounded-none bg-[#1E3CFF] px-5 text-[13.5px] font-medium text-white hover:bg-[#1630D9]"
                                    )}
                                    style={{
                                        clipPath:
                                            "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))",
                                    }}
                                >
                                    Clear search and filters
                                </button>
                                <Link
                                    href="/ai-finder"
                                    className={cn(
                                        buttonVariants({ variant: "outline" }),
                                        "h-10 rounded-none border-[#0D1025] bg-white px-5 text-[13.5px] font-medium text-[#0D1025]"
                                    )}
                                >
                                    Ask AI Finder
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                {items.map((product) => {
                                    const hasDiscount =
                                        product.discountPrice !== null &&
                                        product.discountPrice !== undefined &&
                                        product.discountPrice < product.regularPrice;
                                    const price = hasDiscount
                                        ? product.discountPrice!
                                        : product.regularPrice;

                                    return (
                                        <article
                                            key={product._id}
                                            className="flex flex-col border border-[#E2E8F0] bg-white transition-shadow hover:shadow-md"
                                        >
                                            <div className="aspect-[16/10] w-full overflow-hidden bg-[#EEF2FF]">
                                                {product.thumbnailUrl && (
                                                    // eslint-disable-next-line @next/next/no-img-element
                                                    <img
                                                        src={product.thumbnailUrl}
                                                        alt={product.name}
                                                        className="h-full w-full object-cover"
                                                    />
                                                )}
                                            </div>

                                            <div className="flex flex-1 flex-col p-4">
                                                <div className="flex items-center justify-between text-[12px] text-[#64748B]">
                                                    <span>{product.category}</span>
                                                    <span className="inline-flex items-center gap-1 font-semibold text-[#0D1025]">
                                                        <Star className="size-3.5 fill-[#1E3CFF] text-[#1E3CFF]" />
                                                        {product.averageRating || "New"}
                                                    </span>
                                                </div>

                                                <h3 className="mt-1.5 text-[15.5px] font-semibold text-[#0D1025]">
                                                    {product.name}
                                                </h3>
                                                <p className="mt-1 text-[12.5px] text-[#64748B]">
                                                    By {product.sellerName}
                                                </p>

                                                <div className="mt-5 flex items-center justify-between pt-1">
                                                    <div className="flex items-baseline gap-2">
                                                        <span className="text-[16px] font-bold text-[#0D1025]">
                                                            ৳{price.toLocaleString()}
                                                        </span>
                                                        {hasDiscount && (
                                                            <span className="text-[12px] text-[#94A3B8] line-through">
                                                                ৳{product.regularPrice.toLocaleString()}
                                                            </span>
                                                        )}
                                                    </div>

                                                    <Link
                                                        href={`/products/${product._id}`}
                                                        className={cn(
                                                            buttonVariants({ variant: "outline", size: "sm" }),
                                                            "h-8 rounded-none border-[#0D1025] px-3.5 text-[12px] font-medium text-[#0D1025] hover:bg-[#0D1025] hover:text-white"
                                                        )}
                                                    >
                                                        View Details
                                                    </Link>
                                                </div>
                                            </div>
                                        </article>
                                    );
                                })}
                            </div>

                            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-5 text-[12.5px] text-[#64748B]">
                                <span>
                                    Page {pageParam} of {totalPages}, 12 per page
                                </span>
                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        disabled={pageParam <= 1}
                                        onClick={() => updateUrl({ page: String(pageParam - 1) })}
                                        className="border border-[#E2E8F0] px-3 py-1.5 text-[#0D1025] disabled:opacity-40"
                                    >
                                        Previous
                                    </button>
                                    <span className="bg-[#0D1025] px-3 py-1.5 font-semibold text-white">
                                        {pageParam}
                                    </span>
                                    <button
                                        type="button"
                                        disabled={pageParam >= totalPages}
                                        onClick={() => updateUrl({ page: String(pageParam + 1) })}
                                        className="border border-[#E2E8F0] px-3 py-1.5 text-[#0D1025] disabled:opacity-40"
                                    >
                                        Next
                                    </button>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </section>
        </main>
    );
}

export default function ExploreProductsPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-white" />}>
            <ExploreProductsContent />
        </Suspense>
    );
}

