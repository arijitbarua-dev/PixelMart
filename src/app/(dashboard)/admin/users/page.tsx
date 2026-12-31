"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Ban, Check } from "lucide-react";

type UserRole = "Buyer" | "Seller" | "Admin";
type AccountStatus = "Active" | "Blocked";

interface AdminUser {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    status: AccountStatus;
    registered: string;
    avatarBg: string;
}

const initialUsers: AdminUser[] = [
    { id: "arif-hossain", name: "Arif Hossain", email: "arif@example.com", role: "Buyer", status: "Active", registered: "29 Dec 2026", avatarBg: "#E0E7FF" },
    { id: "mehnaz-draws", name: "Mehnaz Draws", email: "mehnaz@example.com", role: "Seller", status: "Active", registered: "2 Jun 2025", avatarBg: "#FBCFE8" },
    { id: "sadia-karim", name: "Sadia Karim", email: "sadia@example.com", role: "Buyer", status: "Active", registered: "14 Aug 2026", avatarBg: "#C7D2FE" },
    { id: "kite-works", name: "Kite Works", email: "team@kiteworks.example", role: "Seller", status: "Active", registered: "19 Apr 2025", avatarBg: "#BBF7D0" },
    { id: "rumana-akter", name: "Rumana Akter", email: "rumana@example.com", role: "Buyer", status: "Blocked", registered: "7 Sep 2026", avatarBg: "#DCFCE7" },
    { id: "stackbari", name: "Stackbari", email: "hello@stackbari.example", role: "Seller", status: "Active", registered: "11 May 2025", avatarBg: "#DBEAFE" },
    { id: "farhan-admin", name: "Farhan Admin", email: "admin@example.com", role: "Admin", status: "Active", registered: "3 Mar 2025", avatarBg: "#E0E7FF" },
];

export default function AdminUsersPage() {
    const [users, setUsers] = useState<AdminUser[]>(initialUsers);
    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState("All");
    const [statusFilter, setStatusFilter] = useState("All");

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        return users.filter((u) => {
            const matchesSearch =
                !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
            const matchesRole = roleFilter === "All" || u.role === roleFilter;
            const matchesStatus = statusFilter === "All" || u.status === statusFilter;
            return matchesSearch && matchesRole && matchesStatus;
        });
    }, [users, search, roleFilter, statusFilter]);

    const handleRoleChange = (id: string, newRole: UserRole) => {
        setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, role: newRole } : u)));
    };

    const handleToggleBlock = (id: string) => {
        setUsers((prev) =>
            prev.map((u) =>
                u.id === id
                    ? { ...u, status: u.status === "Active" ? "Blocked" : "Active" }
                    : u
            )
        );
    };

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                Users
            </h1>

            <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                {/* Filter Bar */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                    <div className="md:col-span-6">
                        <label className="block text-[12.5px] font-medium text-[#0D1025]">
                            Search users
                        </label>
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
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
                            onChange={(e) => setRoleFilter(e.target.value)}
                            className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                        >
                            <option value="All">All roles</option>
                            <option value="Buyer">Buyer</option>
                            <option value="Seller">Seller</option>
                            <option value="Admin">Admin</option>
                        </select>
                    </div>

                    <div className="md:col-span-3">
                        <label className="block text-[12.5px] font-medium text-[#0D1025]">
                            Account status
                        </label>
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                        >
                            <option value="All">All</option>
                            <option value="Active">Active</option>
                            <option value="Blocked">Blocked</option>
                        </select>
                    </div>
                </div>

                {/* Table */}
                <div className="mt-5 overflow-x-auto">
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
                            {filtered.map((user) => (
                                <tr key={user.id} className="hover:bg-[#F8FAFC]">
                                    <td className="px-4 py-3.5">
                                        <div className="flex items-center gap-3">
                                            <div
                                                className="flex size-8 shrink-0 items-center justify-center text-[11px] font-bold text-[#0D1025]"
                                                style={{ backgroundColor: user.avatarBg }}
                                            >
                                                {user.name
                                                    .split(" ")
                                                    .map((n) => n[0])
                                                    .join("")
                                                    .slice(0, 2)}
                                            </div>
                                            <span className="font-semibold text-[#0D1025]">
                                                {user.name}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3.5 text-[#475569]">{user.email}</td>
                                    <td className="px-4 py-3.5">
                                        {user.role === "Admin" ? (
                                            <span className="text-[#0D1025]">Admin</span>
                                        ) : (
                                            <select
                                                value={user.role}
                                                onChange={(e) =>
                                                    handleRoleChange(user.id, e.target.value as UserRole)
                                                }
                                                className="h-8 rounded-none border border-[#CBD5E1] bg-white px-2.5 text-[12.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                                            >
                                                <option value="Buyer">Buyer</option>
                                                <option value="Seller">Seller</option>
                                            </select>
                                        )}
                                    </td>
                                    <td className="px-4 py-3.5">
                                        {user.status === "Active" ? (
                                            <span className="inline-flex items-center gap-1 bg-[#DCFCE7] px-2.5 py-1 text-[11.5px] font-semibold text-[#166534]">
                                                <Check className="size-3" />
                                                Active
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1 bg-[#FEE2E2] px-2.5 py-1 text-[11.5px] font-semibold text-[#B91C1C]">
                                                <Ban className="size-3" />
                                                Blocked
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-4 py-3.5 text-[#475569]">{user.registered}</td>
                                    <td className="px-4 py-3.5">
                                        {user.role === "Admin" ? (
                                            <span className="block max-w-[180px] text-[11.5px] leading-[1.4] text-[#64748B]">
                                                The only active admin cannot be changed or blocked.
                                            </span>
                                        ) : (
                                            <div className="flex items-center gap-3 text-[12.5px] font-medium">
                                                <Link
                                                    href={`/admin/users/${user.id}`}
                                                    className="text-[#1E3CFF] underline underline-offset-4"
                                                >
                                                    View details
                                                </Link>
                                                <button
                                                    type="button"
                                                    onClick={() => handleToggleBlock(user.id)}
                                                    className={
                                                        user.status === "Active"
                                                            ? "cursor-pointer text-[#B91C1C] underline underline-offset-4"
                                                            : "cursor-pointer text-[#1E3CFF] underline underline-offset-4"
                                                    }
                                                >
                                                    {user.status === "Active" ? "Block" : "Unblock"}
                                                </button>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <p className="mt-4 text-[12px] text-[#64748B]">
                    A blocked user cannot buy, sell, upload or open a dashboard until you unblock them.
                </p>

                {/* Pagination */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-4 text-[12.5px] text-[#64748B]">
                    <span>Showing 1 to {filtered.length} of 3,842 users</span>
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
                            549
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

