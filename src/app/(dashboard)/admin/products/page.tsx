"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Archive, Check, Clock, X } from "lucide-react";
import {
    deleteAdminProductAction,
    getAdminProductsAction,
    updateAdminProductStatusAction,
    type AdminProductItem,
} from "@/lib/actions/admin.actions";

const rejectionReasons = [
    "Preview images are missing or unclear",
    "The file does not match the description",
    "The work belongs to someone else",
    "Another reason",
];

export default function AdminProductsPage() {
    const [products, setProducts] = useState<AdminProductItem[]>([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [categoryFilter, setCategoryFilter] = useState("All");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [rejectTarget, setRejectTarget] = useState<AdminProductItem | null>(null);
    const [selectedReason, setSelectedReason] = useState(rejectionReasons[0]);
    const [details, setDetails] = useState("");

    const [refreshTick, setRefreshTick] = useState(0);

    useEffect(() => {
        let active = true;
        getAdminProductsAction({
            search,
            status: statusFilter,
            category: categoryFilter,
            page,
        })
            .then((res) => {
                if (!active) return;
                setProducts(res.items);
                setTotal(res.total);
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
    }, [search, statusFilter, categoryFilter, page, refreshTick]);

    const handleStatus = async (
        id: string,
        status: "approved" | "rejected" | "archived",
        reason?: string
    ) => {
        await updateAdminProductStatusAction(id, status, reason);
        setRefreshTick((t) => t + 1);
    };

    const handleDelete = async (id: string) => {
        await deleteAdminProductAction(id);
        setRefreshTick((t) => t + 1);
    };

    const handleConfirmReject = async () => {
        if (!rejectTarget) return;
        await handleStatus(
            rejectTarget._id,
            "rejected",
            details.trim() || selectedReason
        );
        setRejectTarget(null);
        setDetails("");
    };

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                Products
            </h1>

            {error && (
                <div className="border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-[13px] text-[#B91C1C]">
                    {error}
                </div>
            )}

            <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                    <div className="md:col-span-6">
                        <label className="block text-[12.5px] font-medium text-[#0D1025]">
                            Search products
                        </label>
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => {
                                setPage(1);
                                setSearch(e.target.value);
                            }}
                            placeholder="Product or seller"
                            className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025]"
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
                            className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025]"
                        >
                            <option value="All">All</option>
                            <option value="pending">Pending</option>
                            <option value="approved">Approved</option>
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
                            className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025]"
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
                    ) : products.length === 0 ? (
                        <p className="py-8 text-[13.5px] text-[#64748B]">No products found.</p>
                    ) : (
                        <table className="w-full min-w-[780px] text-left text-[13px]">
                            <thead>
                                <tr className="bg-[#F8FAFC] text-[12px] font-medium text-[#64748B]">
                                    <th className="px-4 py-3">Product name</th>
                                    <th className="px-4 py-3">Seller</th>
                                    <th className="px-4 py-3">Category</th>
                                    <th className="px-4 py-3">Price</th>
                                    <th className="px-4 py-3">Status</th>
                                    <th className="px-4 py-3">Submitted</th>
                                    <th className="px-4 py-3">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0]">
                                {products.map((item) => {
                                    const price = item.discountPrice ?? item.regularPrice;
                                    return (
                                        <tr key={item._id} className="hover:bg-[#F8FAFC]">
                                            <td className="px-4 py-3.5">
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
                                                            <p className="mt-0.5 text-[11.5px] text-[#B91C1C]">
                                                                {item.rejectionReason}
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3.5 text-[#1E293B]">
                                                {item.sellerName}
                                            </td>
                                            <td className="px-4 py-3.5 text-[#475569]">
                                                {item.category}
                                            </td>
                                            <td className="px-4 py-3.5 font-medium text-[#0D1025]">
                                                ৳{price.toLocaleString()}
                                            </td>
                                            <td className="px-4 py-3.5">
                                                {item.status === "pending" && (
                                                    <span className="inline-flex items-center gap-1 bg-[#FEF3C7] px-2.5 py-1 text-[11.5px] font-semibold text-[#92400E]">
                                                        <Clock className="size-3" />
                                                        Pending
                                                    </span>
                                                )}
                                                {item.status === "approved" && (
                                                    <span className="inline-flex items-center gap-1 bg-[#DCFCE7] px-2.5 py-1 text-[11.5px] font-semibold text-[#166534]">
                                                        <Check className="size-3" />
                                                        Approved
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
                                            <td className="px-4 py-3.5 text-[#475569]">
                                                {new Date(item.createdAt).toLocaleDateString()}
                                            </td>
                                            <td className="px-4 py-3.5">
                                                <div className="flex items-center gap-3 text-[12.5px] font-medium">
                                                    <Link
                                                        href={`/admin/products/${item._id}`}
                                                        className="text-[#1E3CFF] underline underline-offset-4"
                                                    >
                                                        View
                                                    </Link>
                                                    {item.status === "pending" && (
                                                        <>
                                                            <button
                                                                type="button"
                                                                onClick={() => handleStatus(item._id, "approved")}
                                                                className="cursor-pointer text-[#1E3CFF] underline underline-offset-4"
                                                            >
                                                                Approve
                                                            </button>
                                                            <button
                                                                type="button"
                                                                onClick={() => setRejectTarget(item)}
                                                                className="cursor-pointer text-[#B91C1C] underline underline-offset-4"
                                                            >
                                                                Reject
                                                            </button>
                                                        </>
                                                    )}
                                                    {item.status === "approved" && (
                                                        <>
                                                            <button
                                                                type="button"
                                                                onClick={() => handleStatus(item._id, "archived")}
                                                                className="cursor-pointer text-[#1E3CFF] underline underline-offset-4"
                                                            >
                                                                Archive
                                                            </button>
                                                            <button
                                                                type="button"
                                                                onClick={() => handleDelete(item._id)}
                                                                className="cursor-pointer text-[#B91C1C] underline underline-offset-4"
                                                            >
                                                                Delete
                                                            </button>
                                                        </>
                                                    )}
                                                    {(item.status === "rejected" || item.status === "archived") && (
                                                        <>
                                                            <button
                                                                type="button"
                                                                onClick={() => handleStatus(item._id, "approved")}
                                                                className="cursor-pointer text-[#1E3CFF] underline underline-offset-4"
                                                            >
                                                                {item.status === "archived" ? "Restore" : "Approve"}
                                                            </button>
                                                            <button
                                                                type="button"
                                                                onClick={() => handleDelete(item._id)}
                                                                className="cursor-pointer text-[#B91C1C] underline underline-offset-4"
                                                            >
                                                                Delete
                                                            </button>
                                                        </>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    )}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#E2E8F0] pt-4 text-[12.5px] text-[#64748B]">
                    <span>
                        Showing {products.length} of {total} products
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
                        <button
                            type="button"
                            onClick={() => setPage((p) => p + 1)}
                            className="border border-[#E2E8F0] px-3 py-1.5 text-[#0D1025]"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </section>

            {rejectTarget && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div
                        className="w-full max-w-md border border-[#E2E8F0] bg-white p-6"
                        style={{ boxShadow: "8px 8px 0px #1E3CFF" }}
                    >
                        <h2 className="text-[20px] font-bold text-[#0D1025]">
                            Reject {rejectTarget.name}?
                        </h2>
                        <p className="mt-1.5 text-[13px] text-[#475569]">
                            {rejectTarget.sellerName} will see this reason next to the product and can send it again.
                        </p>

                        <div className="mt-5">
                            <p className="text-[12.5px] font-semibold text-[#0D1025]">
                                Reason for rejection
                            </p>
                            <div className="mt-2.5 space-y-2.5">
                                {rejectionReasons.map((reason) => (
                                    <label
                                        key={reason}
                                        className="flex cursor-pointer items-center gap-2.5 text-[13px] text-[#1E293B]"
                                    >
                                        <input
                                            type="radio"
                                            name="rejectionReason"
                                            checked={selectedReason === reason}
                                            onChange={() => setSelectedReason(reason)}
                                            className="accent-[#1E3CFF]"
                                        />
                                        <span>{reason}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div className="mt-4">
                            <label className="block text-[12.5px] font-semibold text-[#0D1025]">
                                Details
                            </label>
                            <textarea
                                rows={3}
                                value={details}
                                onChange={(e) => setDetails(e.target.value)}
                                placeholder="Tell the seller exactly what to fix"
                                className="mt-1.5 w-full rounded-none border border-[#CBD5E1] bg-white p-3 text-[13px] text-[#0D1025]"
                            />
                        </div>

                        <div className="mt-5 flex items-center gap-3">
                            <button
                                type="button"
                                onClick={handleConfirmReject}
                                className="h-10 cursor-pointer bg-[#B91C1C] px-5 text-[13px] font-medium text-white hover:bg-[#991B1B]"
                            >
                                Reject product
                            </button>
                            <button
                                type="button"
                                onClick={() => setRejectTarget(null)}
                                className="h-10 cursor-pointer border border-[#0D1025] bg-white px-5 text-[13px] font-medium text-[#0D1025]"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
