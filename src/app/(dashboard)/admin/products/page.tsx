"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Archive, Check, Clock, X } from "lucide-react";

type ProductStatus = "Pending" | "Approved" | "Rejected" | "Archived";

interface AdminProduct {
    id: string;
    name: string;
    rejectionReason?: string;
    seller: string;
    category: string;
    price: string;
    status: ProductStatus;
    submitted: string;
    bg: string;
}

const initialProducts: AdminProduct[] = [
    { id: "booking-app-ui-kit", name: "Booking app UI kit", seller: "Nodi Studio", category: "UI kits", price: "৳2,200", status: "Pending", submitted: "27 Dec 2026", bg: "#FBCFE8" },
    { id: "class-routine-slides", name: "Class routine slides", seller: "Deckhouse", category: "Presentations", price: "৳350", status: "Pending", submitted: "27 Dec 2026", bg: "#FACC35" },
    { id: "dokan-storefront", name: "Dokan storefront template", seller: "Nodi Studio", category: "Website templates", price: "৳1,900", status: "Approved", submitted: "8 Mar 2026", bg: "#DCE5FF" },
    { id: "pulse-dashboard", name: "Pulse dashboard UI kit", seller: "Kite Works", category: "UI kits", price: "৳3,200", status: "Approved", submitted: "19 May 2026", bg: "#0D1326" },
    { id: "storefront-icon-pack", name: "Storefront icon pack", rejectionReason: "Preview images are missing.", seller: "Nodi Studio", category: "Graphics", price: "৳600", status: "Rejected", submitted: "19 Dec 2026", bg: "#F1F5F9" },
    { id: "shop-launch-posts", name: "Shop launch posts", seller: "Nodi Studio", category: "Graphics", price: "৳500", status: "Archived", submitted: "5 Jan 2026", bg: "#FF6347" },
];

const rejectionReasons = [
    "Preview images are missing or unclear",
    "The file does not match the description",
    "The work belongs to someone else",
    "Another reason",
];

export default function AdminProductsPage() {
    const [products, setProducts] = useState<AdminProduct[]>(initialProducts);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [categoryFilter, setCategoryFilter] = useState("All");

    const [rejectTarget, setRejectTarget] = useState<AdminProduct | null>(null);
    const [selectedReason, setSelectedReason] = useState(rejectionReasons[0]);
    const [details, setDetails] = useState("");

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        return products.filter((p) => {
            const matchesSearch =
                !q || p.name.toLowerCase().includes(q) || p.seller.toLowerCase().includes(q);
            const matchesStatus = statusFilter === "All" || p.status === statusFilter;
            const matchesCat = categoryFilter === "All" || p.category === categoryFilter;
            return matchesSearch && matchesStatus && matchesCat;
        });
    }, [products, search, statusFilter, categoryFilter]);

    const updateStatus = (id: string, status: ProductStatus, reason?: string) => {
        setProducts((prev) =>
            prev.map((p) =>
                p.id === id ? { ...p, status, rejectionReason: reason } : p
            )
        );
    };

    const handleConfirmReject = () => {
        if (!rejectTarget) return;
        updateStatus(rejectTarget.id, "Rejected", details.trim() || selectedReason);
        setRejectTarget(null);
        setDetails("");
    };

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                Products
            </h1>

            <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                {/* Filter Bar */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                    <div className="md:col-span-6">
                        <label className="block text-[12.5px] font-medium text-[#0D1025]">
                            Search products
                        </label>
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Product or seller"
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
                            <option value="Pending">Pending</option>
                            <option value="Approved">Approved</option>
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
                            <option value="Presentations">Presentations</option>
                            <option value="Graphics">Graphics</option>
                        </select>
                    </div>
                </div>

                {/* Table */}
                <div className="mt-5 overflow-x-auto">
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
                            {filtered.map((item) => (
                                <tr key={item.id} className="hover:bg-[#F8FAFC]">
                                    <td className="px-4 py-3.5">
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
                                                    <p className="mt-0.5 text-[11.5px] text-[#B91C1C]">
                                                        {item.rejectionReason}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3.5 text-[#1E293B]">{item.seller}</td>
                                    <td className="px-4 py-3.5 text-[#475569]">{item.category}</td>
                                    <td className="px-4 py-3.5 font-medium text-[#0D1025]">
                                        {item.price}
                                    </td>
                                    <td className="px-4 py-3.5">
                                        {item.status === "Pending" && (
                                            <span className="inline-flex items-center gap-1 bg-[#FEF3C7] px-2.5 py-1 text-[11.5px] font-semibold text-[#92400E]">
                                                <Clock className="size-3" />
                                                Pending
                                            </span>
                                        )}
                                        {item.status === "Approved" && (
                                            <span className="inline-flex items-center gap-1 bg-[#DCFCE7] px-2.5 py-1 text-[11.5px] font-semibold text-[#166534]">
                                                <Check className="size-3" />
                                                Approved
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
                                    <td className="px-4 py-3.5 text-[#475569]">{item.submitted}</td>
                                    <td className="px-4 py-3.5">
                                        <div className="flex items-center gap-3 text-[12.5px] font-medium">
                                            <Link
                                                href={`/admin/products/${item.id}`}
                                                className="text-[#1E3CFF] underline underline-offset-4"
                                            >
                                                View
                                            </Link>
                                            {item.status === "Pending" && (
                                                <>
                                                    <button
                                                        type="button"
                                                        onClick={() => updateStatus(item.id, "Approved")}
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
                                            {item.status === "Approved" && (
                                                <>
                                                    <button
                                                        type="button"
                                                        onClick={() => updateStatus(item.id, "Archived")}
                                                        className="cursor-pointer text-[#1E3CFF] underline underline-offset-4"
                                                    >
                                                        Archive
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            setProducts((prev) =>
                                                                prev.filter((p) => p.id !== item.id)
                                                            )
                                                        }
                                                        className="cursor-pointer text-[#B91C1C] underline underline-offset-4"
                                                    >
                                                        Delete
                                                    </button>
                                                </>
                                            )}
                                            {item.status === "Rejected" && (
                                                <>
                                                    <button
                                                        type="button"
                                                        onClick={() => updateStatus(item.id, "Approved")}
                                                        className="cursor-pointer text-[#1E3CFF] underline underline-offset-4"
                                                    >
                                                        Approve
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            setProducts((prev) =>
                                                                prev.filter((p) => p.id !== item.id)
                                                            )
                                                        }
                                                        className="cursor-pointer text-[#B91C1C] underline underline-offset-4"
                                                    >
                                                        Delete
                                                    </button>
                                                </>
                                            )}
                                            {item.status === "Archived" && (
                                                <>
                                                    <button
                                                        type="button"
                                                        onClick={() => updateStatus(item.id, "Approved")}
                                                        className="cursor-pointer text-[#1E3CFF] underline underline-offset-4"
                                                    >
                                                        Restore
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            setProducts((prev) =>
                                                                prev.filter((p) => p.id !== item.id)
                                                            )
                                                        }
                                                        className="cursor-pointer text-[#B91C1C] underline underline-offset-4"
                                                    >
                                                        Delete
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-4 text-[12.5px] text-[#64748B]">
                    <span>Showing 1 to {filtered.length} of 612 products</span>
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
                            102
                        </button>
                        <button type="button" className="border border-[#E2E8F0] px-3 py-1.5 text-[#0D1025]">
                            Next
                        </button>
                    </div>
                </div>
            </section>

            {/* Reject Product Modal */}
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
                            {rejectTarget.seller} will see this reason next to the product and can send it again.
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
                                className="mt-1.5 w-full rounded-none border border-[#CBD5E1] bg-white p-3 text-[13px] text-[#0D1025] placeholder:text-[#94A3B8] focus:border-[#1E3CFF] focus:outline-none"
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

