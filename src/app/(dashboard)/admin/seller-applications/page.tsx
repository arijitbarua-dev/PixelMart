"use client";

import { useCallback, useEffect, useState } from "react";
import { Check, Clock, X } from "lucide-react";
import { cn } from "cn";
import {
    getAdminSellerApplicationsAction,
    reviewSellerApplicationAction,
    type AdminSellerApplication,
} from "@/lib/actions/admin.actions";
import { buttonVariants } from "@/components/ui/button";

export default function AdminSellerApplicationsPage() {
    const [apps, setApps] = useState<AdminSellerApplication[]>([]);
    const [total, setTotal] = useState(0);
    const [selectedId, setSelectedId] = useState("");
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [rejectReason, setRejectReason] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [refreshTick, setRefreshTick] = useState(0);

    useEffect(() => {
        let active = true;
        getAdminSellerApplicationsAction({
            search,
            status: statusFilter,
        })
            .then((res) => {
                if (!active) return;
                setApps(res.items);
                setTotal(res.total);
                setError("");
                if (res.items.length > 0 && !res.items.some((a) => a._id === selectedId)) {
                    setSelectedId(res.items[0]._id);
                }
            })
            .catch((err) => {
                if (active) setError(err instanceof Error ? err.message : "Failed to load applications");
            })
            .finally(() => {
                if (active) setLoading(false);
            });
        return () => {
            active = false;
        };
    }, [search, statusFilter, selectedId, refreshTick]);

    const selected = apps.find((a) => a._id === selectedId) || apps[0] || null;

    const handleReview = async (action: "approve" | "reject") => {
        if (!selected) return;
        setError("");
        try {
            await reviewSellerApplicationAction(
                selected._id,
                action,
                action === "reject" ? rejectReason || "Application did not meet criteria" : undefined
            );
            setRejectReason("");
            setRefreshTick((t) => t + 1);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Action failed");
        }
    };

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                Seller applications
            </h1>

            {error && (
                <div className="border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-[13px] text-[#B91C1C]">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6 lg:col-span-7">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                        <div className="sm:col-span-8">
                            <label className="block text-[12.5px] font-medium text-[#0D1025]">
                                Search applications
                            </label>
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Store or applicant"
                                className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025]"
                            />
                        </div>
                        <div className="sm:col-span-4">
                            <label className="block text-[12.5px] font-medium text-[#0D1025]">
                                Status
                            </label>
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025]"
                            >
                                <option value="All">All</option>
                                <option value="pending">Pending</option>
                                <option value="approved">Approved</option>
                                <option value="rejected">Rejected</option>
                            </select>
                        </div>
                    </div>

                    <div className="mt-5 overflow-x-auto">
                        {loading ? (
                            <div className="h-40 animate-pulse bg-slate-50" />
                        ) : apps.length === 0 ? (
                            <p className="py-8 text-[13.5px] text-[#64748B]">
                                No seller applications found.
                            </p>
                        ) : (
                            <table className="w-full min-w-[460px] text-left text-[13px]">
                                <thead>
                                    <tr className="bg-[#F8FAFC] text-[12px] font-medium text-[#64748B]">
                                        <th className="px-3.5 py-2.5">Store</th>
                                        <th className="px-3.5 py-2.5">Sent on</th>
                                        <th className="px-3.5 py-2.5">Status</th>
                                        <th className="px-3.5 py-2.5" />
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#E2E8F0]">
                                    {apps.map((app) => {
                                        const isSelected = selected?._id === app._id;
                                        return (
                                            <tr
                                                key={app._id}
                                                className={cn(
                                                    "cursor-pointer transition-colors hover:bg-[#F8FAFC]",
                                                    isSelected && "bg-[#F8FAFC]"
                                                )}
                                                onClick={() => setSelectedId(app._id)}
                                            >
                                                <td className="px-3.5 py-3.5">
                                                    <p className="font-semibold text-[#0D1025]">
                                                        {app.storeName}
                                                    </p>
                                                    <p className="text-[11.5px] text-[#64748B]">
                                                        {app.userName}
                                                    </p>
                                                </td>
                                                <td className="px-3.5 py-3.5 text-[#475569]">
                                                    {new Date(app.createdAt).toLocaleDateString()}
                                                </td>
                                                <td className="px-3.5 py-3.5">
                                                    {app.status === "pending" && (
                                                        <span className="inline-flex items-center gap-1 bg-[#FEF3C7] px-2 py-0.5 text-[11px] font-semibold text-[#92400E]">
                                                            <Clock className="size-3" />
                                                            Pending
                                                        </span>
                                                    )}
                                                    {app.status === "approved" && (
                                                        <span className="inline-flex items-center gap-1 bg-[#DCFCE7] px-2 py-0.5 text-[11px] font-semibold text-[#166534]">
                                                            <Check className="size-3" />
                                                            Approved
                                                        </span>
                                                    )}
                                                    {app.status === "rejected" && (
                                                        <span className="inline-flex items-center gap-1 bg-[#FEE2E2] px-2 py-0.5 text-[11px] font-semibold text-[#B91C1C]">
                                                            <X className="size-3" />
                                                            Rejected
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="px-3.5 py-3.5 text-right text-[12.5px] font-medium">
                                                    {isSelected ? (
                                                        <span className="font-semibold text-[#0D1025]">
                                                            Open now
                                                        </span>
                                                    ) : (
                                                        <span className="text-[#1E3CFF] underline underline-offset-4">
                                                            {app.status === "pending" ? "Review" : "View"}
                                                        </span>
                                                    )}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        )}
                    </div>

                    <div className="mt-5 border-t border-[#E2E8F0] pt-4 text-[12px] text-[#64748B]">
                        Showing {apps.length} of {total} applications
                    </div>
                </section>

                <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6 lg:col-span-5">
                    {!selected ? (
                        <p className="text-[13.5px] text-[#64748B]">
                            Select an application to review.
                        </p>
                    ) : (
                        <>
                            <h2 className="text-[18px] font-bold text-[#0D1025]">
                                {selected.storeName}
                            </h2>
                            <p className="mt-1 text-[13px] text-[#64748B]">
                                {selected.userName} · {selected.userEmail}
                            </p>

                            <dl className="mt-5 space-y-3 text-[13px]">
                                <div className="flex items-center justify-between">
                                    <dt className="text-[#64748B]">Status</dt>
                                    <dd className="font-semibold capitalize text-[#0D1025]">
                                        {selected.status}
                                    </dd>
                                </div>
                                <div className="flex items-center justify-between">
                                    <dt className="text-[#64748B]">Main category</dt>
                                    <dd className="font-semibold text-[#0D1025]">
                                        {selected.category}
                                    </dd>
                                </div>
                                <div className="flex items-center justify-between">
                                    <dt className="text-[#64748B]">Phone</dt>
                                    <dd className="font-semibold text-[#0D1025]">
                                        {selected.phone}
                                    </dd>
                                </div>
                                {selected.portfolio && (
                                    <div className="flex items-center justify-between">
                                        <dt className="text-[#64748B]">Portfolio</dt>
                                        <dd>
                                            <a
                                                href={selected.portfolio}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="font-medium text-[#1E3CFF] underline underline-offset-4"
                                            >
                                                Open link
                                            </a>
                                        </dd>
                                    </div>
                                )}
                                <div className="flex items-center justify-between">
                                    <dt className="text-[#64748B]">Sent on</dt>
                                    <dd className="font-semibold text-[#0D1025]">
                                        {new Date(selected.createdAt).toLocaleDateString()}
                                    </dd>
                                </div>
                            </dl>

                            <div className="mt-5">
                                <p className="text-[12.5px] font-semibold text-[#0D1025]">
                                    Store description
                                </p>
                                <p className="mt-1.5 text-[13px] leading-[1.55] text-[#475569]">
                                    {selected.storeDescription}
                                </p>
                            </div>

                            {selected.status === "pending" && (
                                <div className="mt-5 space-y-2.5">
                                    <input
                                        type="text"
                                        value={rejectReason}
                                        onChange={(e) => setRejectReason(e.target.value)}
                                        placeholder="Rejection reason (required if rejecting)"
                                        className="h-9 w-full border border-[#CBD5E1] px-3 text-[12.5px]"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => handleReview("approve")}
                                        className={cn(
                                            buttonVariants({ size: "default" }),
                                            "h-10 w-full rounded-none bg-[#1E3CFF] text-[13.5px] font-medium text-white hover:bg-[#1630D9]"
                                        )}
                                        style={{
                                            clipPath:
                                                "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))",
                                        }}
                                    >
                                        Approve application
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleReview("reject")}
                                        className="h-10 w-full cursor-pointer border border-[#B91C1C] bg-white text-[13.5px] font-medium text-[#B91C1C] hover:bg-[#FEF2F2]"
                                    >
                                        Reject application
                                    </button>
                                </div>
                            )}

                            <p className="mt-4 text-[12px] leading-[1.5] text-[#64748B]">
                                Approving changes this account from Buyer to Seller right away.
                            </p>
                        </>
                    )}
                </section>
            </div>
        </div>
    );
}
