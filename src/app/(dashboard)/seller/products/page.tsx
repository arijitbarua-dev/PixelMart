"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Archive, Check, Clock, X } from "lucide-react";
import { cn } from "cn";
import {
    archiveSellerProductAction,
    deleteSellerProductAction,
    getSellerProductsAction,
    type SellerProductItem,
} from "@/lib/actions/seller.actions";
import { buttonVariants } from "@/components/ui/button";

export default function SellerProducts() {
    const [items, setItems] = useState<SellerProductItem[]>([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [categoryFilter, setCategoryFilter] = useState("All");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [refreshTick, setRefreshTick] = useState(0);

    const loadProducts = useCallback(async () => {
        try {
            const res = await getSellerProductsAction({
                page,
                status: statusFilter,
                category: categoryFilter,
                search,
            });
            setItems(res.items);
            setTotal(res.total);
            setTotalPages(res.totalPages);
            setError("");
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to load products");
        } finally {
            setLoading(false);
        }
    }, [page, statusFilter, categoryFilter, search]);

    useEffect(() => {
        let active = true;
        getSellerProductsAction({
            page,
            status: statusFilter,
            category: categoryFilter,
            search,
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
    }, [page, statusFilter, categoryFilter, search, refreshTick]);

    const handleArchiveToggle = async (id: string) => {
        await archiveSellerProductAction(id);
        setRefreshTick((t) => t + 1);
    };

    const handleDelete = async (id: string) => {
        await deleteSellerProductAction(id);
        setRefreshTick((t) => t + 1);
    };

    void loadProducts;

    return (
        <div className="mx-auto max-w-6xl space-y-6">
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

            {error && (
                <div className="border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-[13px] text-[#B91C1C]">
                    {error}
                </div>
            )}

            <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                    <div className="md:col-span-6">
                        <label className="block text-[12.5px] font-medium text-[#0D1025]">
                            Search your products
                        </label>
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => {
                                setPage(1);
                                setSearch(e.target.value);
                            }}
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
                            onChange={(e) => {
                                setPage(1);
                                setStatusFilter(e.target.value);
                            }}
                            className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                        >
                            <option value="All">All</option>
                            <option value="approved">Approved</option>
                            <option value="pending">Pending</option>
                            <option value="rejected">Rejected</option>
                            <option value="archived">Archived</option>
                        </select>
                    </div>

                    <div className="md:col-span-3">
                        <label className="block text-[12.5px] font-medium text-[#0D1025]">
                            Category
                        </label>
                        <select
                            value={categoryFilter}
                            onChange={(e) => {
                                setPage(1);
                                setCategoryFilter(e.target.value);
                            }}
                            className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                        >
                            <option value="All">All categories</option>
                            <option value="Website templates">Website templates</option>
                            <option value="UI kits">UI kits</option>
                            <option value="Source code">Source code</option>
                            <option value="Graphics">Graphics</option>
                            <option value="Illustrations">Illustrations</option>
                            <option value="E-books">E-books</option>
                            <option value="Presentations">Presentations</option>
                        </select>
                    </div>
                </div>

                <div className="mt-5 overflow-x-auto">
                    {loading ? (
                        <div className="h-40 animate-pulse bg-slate-50" />
                    ) : items.length === 0 ? (
                        <p className="py-8 text-[13.5px] text-[#64748B]">
                            No products found.
                        </p>
                    ) : (
                        <table className="w-full min-w-[740px] text-left text-[13px]">
                            <thead>
                                <tr className="bg-[#F8FAFC] text-[12px] font-medium text-[#64748B]">
                                    <th className="px-4 py-3">Product name</th>
                                    <th className="px-4 py-3">Category</th>
                                    <th className="px-4 py-3">Price</th>
                                    <th className="px-4 py-3">Status</th>
                                    <th className="px-4 py-3">Created</th>
                                    <th className="px-4 py-3">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0]">
                                {items.map((item) => {
                                    const price = item.discountPrice ?? item.regularPrice;
                                    return (
                                        <tr key={item._id} className="hover:bg-[#F8FAFC]">
                                            <td className="px-4 py-4">
                                                <div className="flex items-start gap-3">
                                                    <div className="mt-0.5 h-10 w-14 shrink-0 overflow-hidden border border-[#E2E8F0] bg-[#F1F5F9]">
                                                        {item.thumbnailUrl && (
                                                            // eslint-disable-next-line @next/next/no-img-element
                                                            <img
                                                                src={item.thumbnailUrl}
                                                                alt={item.name}
                                                                className="h-full w-full object-cover"
                                                            />
                                                        )}
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold text-[#0D1025]">
                                                            {item.name}
                                                        </p>
                                                        {item.status === "rejected" && item.rejectionReason && (
                                                            <p className="mt-1 max-w-xs text-[11.5px] leading-[1.4] text-[#B91C1C]">
                                                                {item.rejectionReason}
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-4 py-4 text-[#475569]">{item.category}</td>
                                            <td className="px-4 py-4 font-medium text-[#0D1025]">
                                                ৳{price.toLocaleString()}
                                            </td>
                                            <td className="px-4 py-4">
                                                {item.status === "approved" && (
                                                    <span className="inline-flex items-center gap-1 bg-[#DCFCE7] px-2.5 py-1 text-[11.5px] font-semibold text-[#166534]">
                                                        <Check className="size-3" />
                                                        Approved
                                                    </span>
                                                )}
                                                {item.status === "pending" && (
                                                    <span className="inline-flex items-center gap-1 bg-[#FEF3C7] px-2.5 py-1 text-[11.5px] font-semibold text-[#92400E]">
                                                        <Clock className="size-3" />
                                                        Pending
                                                    </span>
                                                )}
                                                {item.status === "rejected" && (
                                                    <span className="inline-flex items-center gap-1 bg-[#FEE2E2] px-2.5 py-1 text-[11.5px] font-semibold text-[#B91C1C]">
                                                        <X className="size-3" />
                                                        Rejected
                                                    </span>
                                                )}
                                                {item.status === "archived" && (
                                                    <span className="inline-flex items-center gap-1 bg-[#E2E8F0] px-2.5 py-1 text-[11.5px] font-semibold text-[#334155]">
                                                        <Archive className="size-3" />
                                                        Archived
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-4 py-4 text-[#475569]">
                                                {new Date(item.createdAt).toLocaleDateString()}
                                            </td>
                                            <td className="px-4 py-4">
                                                <div className="flex items-center gap-3 text-[12.5px] font-medium">
                                                    <Link
                                                        href={`/products/${item._id}`}
                                                        className="text-[#1E3CFF] underline underline-offset-4"
                                                    >
                                                        View
                                                    </Link>
                                                    <Link
                                                        href={`/seller/products/${item._id}/edit`}
                                                        className="text-[#1E3CFF] underline underline-offset-4"
                                                    >
                                                        Update
                                                    </Link>
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            item.status === "pending" || item.status === "rejected"
                                                                ? handleDelete(item._id)
                                                                : handleArchiveToggle(item._id)
                                                        }
                                                        className={cn(
                                                            "cursor-pointer underline underline-offset-4",
                                                            item.status === "archived"
                                                                ? "text-[#1E3CFF]"
                                                                : "text-[#B91C1C]"
                                                        )}
                                                    >
                                                        {item.status === "archived"
                                                            ? "Restore"
                                                            : item.status === "pending" || item.status === "rejected"
                                                            ? "Delete"
                                                            : "Archive"}
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    )}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-4 text-[12.5px] text-[#64748B]">
                    <span>
                        Showing {items.length} of {total} products
                    </span>
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            disabled={page <= 1}
                            onClick={() => setPage((p) => Math.max(1, p - 1))}
                            className="border border-[#E2E8F0] px-3 py-1.5 text-[#0D1025] disabled:opacity-40"
                        >
                            Previous
                        </button>
                        <span className="px-2">
                            Page {page} of {totalPages}
                        </span>
                        <button
                            type="button"
                            disabled={page >= totalPages}
                            onClick={() => setPage((p) => p + 1)}
                            className="border border-[#E2E8F0] px-3 py-1.5 text-[#0D1025] disabled:opacity-40"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}
