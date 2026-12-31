"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Ban, Check } from "lucide-react";
import { cn } from "cn";
import {
    getAdminUserDetailsAction,
    toggleAdminUserBlockAction,
    updateAdminUserRoleAction,
    type AdminUserDetailResponse,
} from "@/lib/actions/admin.actions";
import { buttonVariants } from "@/components/ui/button";

export default function AdminUserDetailsPage() {
    const { id } = useParams<{ id: string }>();
    const [data, setData] = useState<AdminUserDetailResponse | null>(null);
    const [role, setRole] = useState("buyer");
    const [loading, setLoading] = useState(true);
    const [msg, setMsg] = useState("");
    const [error, setError] = useState("");

    const [refreshTick, setRefreshTick] = useState(0);

    useEffect(() => {
        if (!id) return;
        let active = true;
        getAdminUserDetailsAction(id)
            .then((res) => {
                if (!active) return;
                setData(res);
                setRole((res.user.role || "buyer").toLowerCase());
            })
            .catch((err) => {
                if (active) setError(err instanceof Error ? err.message : "Failed to load user");
            })
            .finally(() => {
                if (active) setLoading(false);
            });
        return () => {
            active = false;
        };
    }, [id, refreshTick]);

    const handleSaveRole = async () => {
        setError("");
        setMsg("");
        try {
            await updateAdminUserRoleAction(id, role);
            setMsg(`Role updated to ${role}.`);
            setRefreshTick((t) => t + 1);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to update role");
        }
    };

    const handleToggleBlock = async () => {
        if (!data) return;
        setError("");
        setMsg("");
        try {
            const nextBlocked = !data.user.blocked;
            await toggleAdminUserBlockAction(id, nextBlocked);
            setMsg(nextBlocked ? "Account blocked." : "Account unblocked.");
            setRefreshTick((t) => t + 1);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to update block status");
        }
    };

    if (loading) {
        return <div className="mx-auto max-w-6xl py-10 text-[14px] text-[#64748B]">Loading user...</div>;
    }

    if (!data) {
        return <div className="mx-auto max-w-6xl py-10 text-[14px] text-[#B91C1C]">{error || "User not found."}</div>;
    }

    const { user, stats, paidOrders } = data;
    const isBlocked = Boolean(user.blocked);

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                        {user.name}
                    </h1>
                    {isBlocked ? (
                        <span className="inline-flex items-center gap-1 bg-[#FEE2E2] px-2.5 py-1 text-[11.5px] font-semibold text-[#B91C1C]">
                            <Ban className="size-3" />
                            Blocked
                        </span>
                    ) : (
                        <span className="inline-flex items-center gap-1 bg-[#DCFCE7] px-2.5 py-1 text-[11.5px] font-semibold text-[#166534]">
                            <Check className="size-3" />
                            Active
                        </span>
                    )}
                </div>

                <Link
                    href="/admin/users"
                    className="text-[13px] font-medium text-[#0D1025] underline underline-offset-4 hover:text-[#1E3CFF]"
                >
                    Back to Users
                </Link>
            </div>

            {msg && (
                <div className="border border-[#BBF7D0] bg-[#DCFCE7] px-4 py-2.5 text-[13px] font-medium text-[#166534]">
                    {msg}
                </div>
            )}
            {error && (
                <div className="border border-[#FECACA] bg-[#FEF2F2] px-4 py-2.5 text-[13px] text-[#B91C1C]">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 divide-y divide-[#E2E8F0] border border-[#E2E8F0] bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                <div className="p-5">
                    <p className="text-[12.5px] text-[#475569]">Paid orders</p>
                    <p className="mt-1.5 text-[28px] font-bold text-[#0D1025]">
                        {stats.paidOrders}
                    </p>
                </div>
                <div className="p-5">
                    <p className="text-[12.5px] text-[#475569]">Total amount spent</p>
                    <p className="mt-1.5 text-[28px] font-bold text-[#0D1025]">
                        ৳{stats.totalSpent.toLocaleString()}
                    </p>
                </div>
                <div className="p-5">
                    <p className="text-[12.5px] text-[#475569]">Reviews written</p>
                    <p className="mt-1.5 text-[28px] font-bold text-[#0D1025]">
                        {stats.reviewsWritten}
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6 lg:col-span-7">
                    <h2 className="text-[16px] font-semibold text-[#0D1025]">
                        Paid orders
                    </h2>

                    <div className="mt-4 overflow-x-auto">
                        {paidOrders.length === 0 ? (
                            <p className="py-6 text-[13px] text-[#64748B]">No paid orders yet.</p>
                        ) : (
                            <table className="w-full min-w-[480px] text-left text-[13px]">
                                <thead>
                                    <tr className="bg-[#F8FAFC] text-[12px] font-medium text-[#64748B]">
                                        <th className="px-3.5 py-2.5">Order ID</th>
                                        <th className="px-3.5 py-2.5">Products</th>
                                        <th className="px-3.5 py-2.5">Date</th>
                                        <th className="px-3.5 py-2.5 text-right">Total</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#E2E8F0]">
                                    {paidOrders.map((o) => (
                                        <tr key={o._id} className="hover:bg-[#F8FAFC]">
                                            <td className="px-3.5 py-3 font-semibold text-[#0D1025]">
                                                <Link href={`/admin/orders/${o._id}`} className="hover:text-[#1E3CFF]">
                                                    {o.orderCode || o._id}
                                                </Link>
                                            </td>
                                            <td className="px-3.5 py-3 text-[#1E293B]">
                                                {(o.items || []).map((i) => i.title).join(", ") || "—"}
                                            </td>
                                            <td className="px-3.5 py-3 text-[#475569]">
                                                {new Date(o.createdAt).toLocaleDateString()}
                                            </td>
                                            <td className="px-3.5 py-3 text-right font-medium text-[#0D1025]">
                                                ৳{o.totalAmount.toLocaleString()}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </section>

                <div className="space-y-6 lg:col-span-5">
                    <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <h2 className="text-[16px] font-semibold text-[#0D1025]">Account</h2>

                        <div className="mt-4 flex items-center gap-3">
                            <div className="flex size-11 shrink-0 items-center justify-center overflow-hidden bg-[#C7D2FE] text-[13px] font-bold text-[#0D1025]">
                                {user.image ? (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img
                                        src={user.image}
                                        alt={user.name}
                                        referrerPolicy="no-referrer"
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    (user.name || "U").slice(0, 2).toUpperCase()
                                )}
                            </div>
                            <div>
                                <p className="text-[14px] font-semibold text-[#0D1025]">
                                    {user.name}
                                </p>
                                <p className="text-[12.5px] text-[#64748B]">{user.email}</p>
                            </div>
                        </div>

                        <dl className="mt-5 space-y-3 text-[13px]">
                            <div className="flex items-center justify-between">
                                <dt className="text-[#64748B]">Phone</dt>
                                <dd className="font-semibold text-[#0D1025]">
                                    {user.phone || "—"}
                                </dd>
                            </div>
                            <div className="flex items-center justify-between">
                                <dt className="text-[#64748B]">Registered</dt>
                                <dd className="font-semibold text-[#0D1025]">
                                    {user.createdAt
                                        ? new Date(user.createdAt).toLocaleDateString()
                                        : "—"}
                                </dd>
                            </div>
                        </dl>

                        <div className="mt-5">
                            <label className="block text-[12.5px] font-medium text-[#0D1025]">
                                Role
                            </label>
                            <select
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025]"
                            >
                                <option value="buyer">Buyer</option>
                                <option value="seller">Seller</option>
                                <option value="admin">Admin</option>
                            </select>

                            <button
                                type="button"
                                onClick={handleSaveRole}
                                className={cn(
                                    buttonVariants({ size: "default" }),
                                    "mt-3 h-10 w-full rounded-none bg-[#1E3CFF] text-[13.5px] font-medium text-white hover:bg-[#1630D9]"
                                )}
                                style={{
                                    clipPath:
                                        "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))",
                                }}
                            >
                                Save role
                            </button>
                        </div>
                    </section>

                    <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <h2 className="text-[16px] font-semibold text-[#0D1025]">Access</h2>
                        <p className="mt-2 text-[12.5px] leading-[1.55] text-[#475569]">
                            A blocked account cannot buy, sell, upload or open a dashboard until you unblock it.
                        </p>
                        <button
                            type="button"
                            onClick={handleToggleBlock}
                            className="mt-4 h-10 w-full cursor-pointer border border-[#B91C1C] bg-white text-[13.5px] font-medium text-[#B91C1C] hover:bg-[#FEF2F2]"
                        >
                            {isBlocked ? "Unblock account" : "Block account"}
                        </button>
                    </section>
                </div>
            </div>
        </div>
    );
}
