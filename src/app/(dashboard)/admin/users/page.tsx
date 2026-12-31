"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Ban, Check } from "lucide-react";
import {
    getAdminUsersAction,
    toggleAdminUserBlockAction,
    updateAdminUserRoleAction,
    type AdminUserItem,
} from "@/lib/actions/admin.actions";

export default function AdminUsersPage() {
    const [users, setUsers] = useState<AdminUserItem[]>([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState("All");
    const [statusFilter, setStatusFilter] = useState("All");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [refreshTick, setRefreshTick] = useState(0);

    useEffect(() => {
        let active = true;
        getAdminUsersAction({
            search,
            role: roleFilter,
            status: statusFilter,
            page,
        })
            .then((res) => {
                if (!active) return;
                setUsers(res.items);
                setTotal(res.total);
                setError("");
            })
            .catch((err) => {
                if (active) setError(err instanceof Error ? err.message : "Failed to load users");
            })
            .finally(() => {
                if (active) setLoading(false);
            });
        return () => {
            active = false;
        };
    }, [search, roleFilter, statusFilter, page, refreshTick]);

    const handleRoleChange = async (id: string, newRole: string) => {
        setError("");
        try {
            await updateAdminUserRoleAction(id, newRole);
            setRefreshTick((t) => t + 1);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to update role");
        }
    };

    const handleToggleBlock = async (id: string, currentlyBlocked: boolean) => {
        setError("");
        try {
            await toggleAdminUserBlockAction(id, !currentlyBlocked);
            setRefreshTick((t) => t + 1);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to update block status");
        }
    };

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                Users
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
                            Search users
                        </label>
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => {
                                setPage(1);
                                setSearch(e.target.value);
                            }}
                            placeholder="Name or email"
                            className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] placeholder:text-[#94A3B8] focus:border-[#1E3CFF] focus:outline-none"
                        />
                    </div>

                    <div className="md:col-span-3">
                        <label className="block text-[12.5px] font-medium text-[#0D1025]">
                            Role
                        </label>
                        <select
                            value={roleFilter}
                            onChange={(e) => {
                                setPage(1);
                                setRoleFilter(e.target.value);
                            }}
                            className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                        >
                            <option value="All">All roles</option>
                            <option value="buyer">Buyer</option>
                            <option value="seller">Seller</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>

                    <div className="md:col-span-3">
                        <label className="block text-[12.5px] font-medium text-[#0D1025]">
                            Account status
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
                            <option value="active">Active</option>
                            <option value="blocked">Blocked</option>
                        </select>
                    </div>
                </div>

                <div className="mt-5 overflow-x-auto">
                    {loading ? (
                        <div className="h-40 animate-pulse bg-slate-50" />
                    ) : users.length === 0 ? (
                        <p className="py-8 text-[13.5px] text-[#64748B]">No users found.</p>
                    ) : (
                        <table className="w-full min-w-[780px] text-left text-[13px]">
                            <thead>
                                <tr className="bg-[#F8FAFC] text-[12px] font-medium text-[#64748B]">
                                    <th className="px-4 py-3">Name</th>
                                    <th className="px-4 py-3">Email</th>
                                    <th className="px-4 py-3">Role</th>
                                    <th className="px-4 py-3">Account status</th>
                                    <th className="px-4 py-3">Registered</th>
                                    <th className="px-4 py-3">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0]">
                                {users.map((user) => {
                                    const role = (user.role || "buyer").toLowerCase();
                                    const isBlocked = Boolean(user.blocked);
                                    const initials = (user.name || user.email || "U")
                                        .split(" ")
                                        .map((n) => n[0])
                                        .join("")
                                        .slice(0, 2)
                                        .toUpperCase();

                                    return (
                                        <tr key={user._id} className="hover:bg-[#F8FAFC]">
                                            <td className="px-4 py-3.5">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex size-8 shrink-0 items-center justify-center overflow-hidden bg-[#E0E7FF] text-[11px] font-bold text-[#0D1025]">
                                                        {user.image ? (
                                                            // eslint-disable-next-line @next/next/no-img-element
                                                            <img
                                                                src={user.image}
                                                                alt={user.name}
                                                                referrerPolicy="no-referrer"
                                                                className="h-full w-full object-cover"
                                                            />
                                                        ) : (
                                                            initials
                                                        )}
                                                    </div>
                                                    <span className="font-semibold text-[#0D1025]">
                                                        {user.name}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3.5 text-[#475569]">{user.email}</td>
                                            <td className="px-4 py-3.5">
                                                {role === "admin" ? (
                                                    <span className="capitalize text-[#0D1025]">Admin</span>
                                                ) : (
                                                    <select
                                                        value={role}
                                                        onChange={(e) => handleRoleChange(user._id, e.target.value)}
                                                        className="h-8 rounded-none border border-[#CBD5E1] bg-white px-2.5 text-[12.5px] text-[#0D1025]"
                                                    >
                                                        <option value="buyer">Buyer</option>
                                                        <option value="seller">Seller</option>
                                                    </select>
                                                )}
                                            </td>
                                            <td className="px-4 py-3.5">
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
                                            </td>
                                            <td className="px-4 py-3.5 text-[#475569]">
                                                {user.createdAt
                                                    ? new Date(user.createdAt).toLocaleDateString()
                                                    : "—"}
                                            </td>
                                            <td className="px-4 py-3.5">
                                                <div className="flex items-center gap-3 text-[12.5px] font-medium">
                                                    <Link
                                                        href={`/admin/users/${user._id}`}
                                                        className="text-[#1E3CFF] underline underline-offset-4"
                                                    >
                                                        View details
                                                    </Link>
                                                    {role !== "admin" && (
                                                        <button
                                                            type="button"
                                                            onClick={() => handleToggleBlock(user._id, isBlocked)}
                                                            className={
                                                                isBlocked
                                                                    ? "cursor-pointer text-[#1E3CFF] underline underline-offset-4"
                                                                    : "cursor-pointer text-[#B91C1C] underline underline-offset-4"
                                                            }
                                                        >
                                                            {isBlocked ? "Unblock" : "Block"}
                                                        </button>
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

                <p className="mt-4 text-[12px] text-[#64748B]">
                    A blocked user cannot buy, sell, upload or open a dashboard until you unblock them.
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-4 text-[12.5px] text-[#64748B]">
                    <span>
                        Showing {users.length} of {total} users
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
        </div>
    );
}
