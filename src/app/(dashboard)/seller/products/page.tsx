"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Archive, Check, Clock, X } from "lucide-react";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";

type ProductStatus = "Approved" | "Pending" | "Rejected" | "Archived";

interface SellerProduct {
    id: string;
    name: string;
    rejectionReason?: string;
    category: string;
    price: string;
    sales: number;
    rating: string;
    status: ProductStatus;
    created: string;
    bg: string;
}

const initialProducts: SellerProduct[] = [
    {
        id: "dokan-storefront",
        name: "Dokan storefront template",
        category: "Website templates",
        price: "৳1,900",
        sales: 342,
        rating: "4.8",
        status: "Approved",
        created: "8 Mar 2026",
        bg: "#DCE5FF",
    },
    {
        id: "freelance-handbook",
        name: "Freelance pricing handbook",
        category: "E-books",
        price: "৳450",
        sales: 287,
        rating: "4.8",
        status: "Approved",
        created: "2 Apr 2026",
        bg: "#FAD2C4",
    },
    {
        id: "folio-portfolio",
        name: "Folio portfolio template",
        category: "Website templates",
        price: "৳1,800",
        sales: 64,
        rating: "4.5",
        status: "Approved",
        created: "11 Nov 2026",
        bg: "#C7BDFF",
    },
    {
        id: "booking-app-ui",
        name: "Booking app UI kit",
        category: "UI kits",
        price: "৳2,200",
        sales: 0,
        rating: "None",
        status: "Pending",
        created: "27 Dec 2026",
        bg: "#FBCFE8",
    },
    {
        id: "storefront-icon-pack",
        name: "Storefront icon pack",
        rejectionReason: "Preview images are missing. Add at least 2 and send it again.",
        category: "Graphics",
        price: "৳600",
        sales: 0,
        rating: "None",
        status: "Rejected",
        created: "19 Dec 2026",
        bg: "#F1F5F9",
    },
    {
        id: "shop-launch-posts",
        name: "Shop launch posts",
        category: "Graphics",
        price: "৳500",
        sales: 38,
        rating: "4.1",
        status: "Archived",
        created: "5 Jan 2026",
        bg: "#FF6347",
    },
];

export default function SellerProducts() {
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [categoryFilter, setCategoryFilter] = useState("All");

    const filtered = useMemo(() => {
        return initialProducts.filter((item) => {
            const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
            const matchesStatus = statusFilter === "All" || item.status === statusFilter;
            const matchesCategory = categoryFilter === "All" || item.category === categoryFilter;
            return matchesSearch && matchesStatus && matchesCategory;
        });
    }, [search, statusFilter, categoryFilter]);

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            {/* Header Row */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                    My Products
                </h1>
                <Link
                    href="/seller/add-product"
                    className={cn(
                        buttonVariants({ size: "default" }),
                        "h-10 rounded-none bg-[#1E3CFF] px-5 text-[13.5px] font-medium text-white hover:bg-[#1630D9]"
                    )}
                    style={{
                        clipPath:
                            "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))",
                    }}
                >
                    Add Product
                </Link>
            </div>

            <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                {/* Filter Bar */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                    <div className="md:col-span-6">
                        <label className="block text-[12.5px] font-medium text-[#0D1025]">
                            Search your products
                        </label>
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Product name"
                            className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] placeholder:text-[#94A3B8] focus:border-[#1E3CFF] focus:outline-none"
                        />
                    </div>

                    <div className="md:col-span-3">
                        <label className="block text-[12.5px] font-medium text-[#0D1025]">
                            Status
                        </label>
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                        >
                            <option value="All">All</option>
                            <option value="Approved">Approved</option>
                            <option value="Pending">Pending</option>
                            <option value="Rejected">Rejected</option>
                            <option value="Archived">Archived</option>
                        </select>
                    </div>

                    <div className="md:col-span-3">
                        <label className="block text-[12.5px] font-medium text-[#0D1025]">
                            Category
                        </label>
                        <select
                            value={categoryFilter}
                            onChange={(e) => setCategoryFilter(e.target.value)}
                            className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                        >
                            <option value="All">All categories</option>
                            <option value="Website templates">Website templates</option>
                            <option value="UI kits">UI kits</option>
                            <option value="Graphics">Graphics</option>
                            <option value="E-books">E-books</option>
                        </select>
                    </div>
                </div>

                {/* Products Table */}
                <div className="mt-5 overflow-x-auto">
                    <table className="w-full min-w-[780px] text-left text-[13px]">
                        <thead>
                            <tr className="bg-[#F8FAFC] text-[12px] font-medium text-[#64748B]">
                                <th className="px-4 py-3">Product name</th>
                                <th className="px-4 py-3">Category</th>
                                <th className="px-4 py-3">Price</th>
                                <th className="px-4 py-3">Sales</th>
                                <th className="px-4 py-3">Rating</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3">Created</th>
                                <th className="px-4 py-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0]">
                            {filtered.map((item) => (
                                <tr key={item.id} className="hover:bg-[#F8FAFC]">
                                    <td className="px-4 py-4">
                                        <div className="flex items-start gap-3">
                                            <div
                                                className="mt-0.5 h-10 w-14 shrink-0 border border-[#E2E8F0]"
                                                style={{ backgroundColor: item.bg }}
                                            />
                                            <div>
                                                <p className="font-semibold text-[#0D1025]">
                                                    {item.name}
                                                </p>
                                                {item.rejectionReason && (
                                                    <p className="mt-1 max-w-xs text-[11.5px] leading-[1.4] text-[#B91C1C]">
                                                        {item.rejectionReason}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-4 text-[#475569]">{item.category}</td>
                                    <td className="px-4 py-4 font-medium text-[#0D1025]">
                                        {item.price}
                                    </td>
                                    <td className="px-4 py-4 text-[#1E293B]">{item.sales}</td>
                                    <td className="px-4 py-4 text-[#1E293B]">{item.rating}</td>
                                    <td className="px-4 py-4">
                                        {item.status === "Approved" && (
                                            <span className="inline-flex items-center gap-1 bg-[#DCFCE7] px-2.5 py-1 text-[11.5px] font-semibold text-[#166534]">
                                                <Check className="size-3" />
                                                Approved
                                            </span>
                                        )}
                                        {item.status === "Pending" && (
                                            <span className="inline-flex items-center gap-1 bg-[#FEF3C7] px-2.5 py-1 text-[11.5px] font-semibold text-[#92400E]">
                                                <Clock className="size-3" />
                                                Pending
                                            </span>
                                        )}
                                        {item.status === "Rejected" && (
                                            <span className="inline-flex items-center gap-1 bg-[#FEE2E2] px-2.5 py-1 text-[11.5px] font-semibold text-[#B91C1C]">
                                                <X className="size-3" />
                                                Rejected
                                            </span>
                                        )}
                                        {item.status === "Archived" && (
                                            <span className="inline-flex items-center gap-1 bg-[#E2E8F0] px-2.5 py-1 text-[11.5px] font-semibold text-[#334155]">
                                                <Archive className="size-3" />
                                                Archived
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-4 py-4 text-[#475569]">{item.created}</td>
                                    <td className="px-4 py-4">
                                        <div className="flex items-center gap-3 text-[12.5px] font-medium">
                                            <Link
                                                href={`/products/${item.id}`}
                                                className="text-[#1E3CFF] underline underline-offset-4"
                                            >
                                                View
                                            </Link>
                                            <Link
                                                href={`/seller/products/${item.id}/edit`}
                                                className="text-[#1E3CFF] underline underline-offset-4"
                                            >
                                                Update
                                            </Link>
                                            <button
                                                type="button"
                                                className={cn(
                                                    "cursor-pointer underline underline-offset-4",
                                                    item.status === "Archived"
                                                        ? "text-[#1E3CFF]"
                                                        : "text-[#B91C1C]"
                                                )}
                                            >
                                                {item.status === "Archived"
                                                    ? "Restore"
                                                    : item.status === "Pending" || item.status === "Rejected"
                                                    ? "Delete"
                                                    : "Archive"}
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-4 text-[12.5px] text-[#64748B]">
                    <span>Showing 1 to {filtered.length} of 29 products</span>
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
                            5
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
