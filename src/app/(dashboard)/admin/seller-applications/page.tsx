"use client";

import { useMemo, useState } from "react";
import { Check, Clock, X } from "lucide-react";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";

type AppStatus = "Pending" | "Approved" | "Rejected";

interface SellerApplication {
    id: string;
    store: string;
    applicant: string;
    email: string;
    sentOn: string;
    status: AppStatus;
    category: string;
    phone: string;
    portfolio: string;
    description: string;
    avatarBg: string;
}

const initialApplications: SellerApplication[] = [
    {
        id: "sadia-makes",
        store: "Sadia Makes",
        applicant: "Sadia Karim",
        email: "sadia@example.com",
        sentOn: "27 Dec 2026",
        status: "Pending",
        category: "Graphics",
        phone: "01XXXXXXXXX",
        portfolio: "https://sadiamakes.example",
        description: "Hand-drawn social media templates for small food businesses in Bangla and English.",
        avatarBg: "#C7D2FE",
    },
    {
        id: "hossain-slides",
        store: "Hossain Slides",
        applicant: "Arif Hossain",
        email: "arif@example.com",
        sentOn: "26 Dec 2026",
        status: "Pending",
        category: "Presentations",
        phone: "01XXXXXXXXX",
        portfolio: "https://hossainslides.example",
        description: "Clean pitch decks and academic presentation templates for founders and students.",
        avatarBg: "#E0E7FF",
    },
    {
        id: "tanvir-type",
        store: "Tanvir Type",
        applicant: "Tanvir Ahmed",
        email: "tanvir@example.com",
        sentOn: "22 Dec 2026",
        status: "Approved",
        category: "Graphics",
        phone: "01XXXXXXXXX",
        portfolio: "https://tanvirtype.example",
        description: "Display fonts and vector lettering packs.",
        avatarBg: "#BBF7D0",
    },
    {
        id: "akter-icons",
        store: "Akter Icons",
        applicant: "Rumana Akter",
        email: "rumana@example.com",
        sentOn: "18 Dec 2026",
        status: "Rejected",
        category: "Illustrations",
        phone: "01XXXXXXXXX",
        portfolio: "https://aktericons.example",
        description: "Minimal pixel icon packs for mobile apps.",
        avatarBg: "#DCFCE7",
    },
];

export default function AdminSellerApplicationsPage() {
    const [apps, setApps] = useState<SellerApplication[]>(initialApplications);
    const [selectedId, setSelectedId] = useState(initialApplications[0].id);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        return apps.filter((a) => {
            const matchesSearch =
                !q || a.store.toLowerCase().includes(q) || a.applicant.toLowerCase().includes(q);
            const matchesStatus = statusFilter === "All" || a.status === statusFilter;
            return matchesSearch && matchesStatus;
        });
    }, [apps, search, statusFilter]);

    const selected = apps.find((a) => a.id === selectedId) || apps[0];

    const updateStatus = (id: string, status: AppStatus) => {
        setApps((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
    };

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                Seller applications
            </h1>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Left Table */}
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
                                className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] placeholder:text-[#94A3B8] focus:border-[#1E3CFF] focus:outline-none"
                            />
                        </div>
                        <div className="sm:col-span-4">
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
                            </select>
                        </div>
                    </div>

                    <div className="mt-5 overflow-x-auto">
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
                                {filtered.map((app) => {
                                    const isSelected = app.id === selected.id;
                                    return (
                                        <tr
                                            key={app.id}
                                            className={cn(
                                                "cursor-pointer transition-colors hover:bg-[#F8FAFC]",
                                                isSelected && "bg-[#F8FAFC]"
                                            )}
                                            onClick={() => setSelectedId(app.id)}
                                        >
                                            <td className="px-3.5 py-3.5">
                                                <div className="flex items-center gap-3">
                                                    <div
                                                        className="flex size-8 shrink-0 items-center justify-center text-[11px] font-bold text-[#0D1025]"
                                                        style={{ backgroundColor: app.avatarBg }}
                                                    >
                                                        {app.applicant
                                                            .split(" ")
                                                            .map((n) => n[0])
                                                            .join("")
                                                            .slice(0, 2)}
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold text-[#0D1025]">
                                                            {app.store}
                                                        </p>
                                                        <p className="text-[11.5px] text-[#64748B]">
                                                            {app.applicant}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-3.5 py-3.5 text-[#475569]">
                                                {app.sentOn}
                                            </td>
                                            <td className="px-3.5 py-3.5">
                                                {app.status === "Pending" && (
                                                    <span className="inline-flex items-center gap-1 bg-[#FEF3C7] px-2 py-0.5 text-[11px] font-semibold text-[#92400E]">
                                                        <Clock className="size-3" />
                                                        Pending
                                                    </span>
                                                )}
                                                {app.status === "Approved" && (
                                                    <span className="inline-flex items-center gap-1 bg-[#DCFCE7] px-2 py-0.5 text-[11px] font-semibold text-[#166534]">
                                                        <Check className="size-3" />
                                                        Approved
                                                    </span>
                                                )}
                                                {app.status === "Rejected" && (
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
                                                        {app.status === "Pending" ? "Review" : "View"}
                                                    </span>
                                                )}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-4 text-[12px] text-[#64748B]">
                        <span>Showing {filtered.length} of 37 applications</span>
                        <div className="flex items-center gap-1">
                            <button type="button" className="border border-[#E2E8F0] px-2.5 py-1 text-[#94A3B8]">
                                Previous
                            </button>
                            <button type="button" className="bg-[#0D1025] px-2.5 py-1 font-semibold text-white">
                                1
                            </button>
                            <button type="button" className="border border-[#E2E8F0] px-2.5 py-1 text-[#0D1025]">
                                2
                            </button>
                            <button type="button" className="border border-[#E2E8F0] px-2.5 py-1 text-[#0D1025]">
                                3
                            </button>
                            <span className="px-1">..</span>
                            <button type="button" className="border border-[#E2E8F0] px-2.5 py-1 text-[#0D1025]">
                                10
                            </button>
                            <button type="button" className="border border-[#E2E8F0] px-2.5 py-1 text-[#0D1025]">
                                Next
                            </button>
                        </div>
                    </div>
                </section>

                {/* Right Application Detail Panel */}
                <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6 lg:col-span-5">
                    <h2 className="text-[18px] font-bold text-[#0D1025]">
                        {selected.store}
                    </h2>

                    <div className="mt-4 flex items-center gap-3">
                        <div
                            className="flex size-10 shrink-0 items-center justify-center text-[12px] font-bold text-[#0D1025]"
                            style={{ backgroundColor: selected.avatarBg }}
                        >
                            {selected.applicant
                                .split(" ")
                                .map((n) => n[0])
                                .join("")
                                .slice(0, 2)}
                        </div>
                        <div>
                            <p className="text-[13.5px] font-semibold text-[#0D1025]">
                                {selected.applicant}
                            </p>
                            <p className="text-[12px] text-[#64748B]">{selected.email}</p>
                        </div>
                    </div>

                    <dl className="mt-5 space-y-3 text-[13px]">
                        <div className="flex items-center justify-between">
                            <dt className="text-[#64748B]">Status</dt>
                            <dd>
                                {selected.status === "Pending" && (
                                    <span className="inline-flex items-center gap-1 bg-[#FEF3C7] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#92400E]">
                                        <Clock className="size-3" />
                                        Pending
                                    </span>
                                )}
                                {selected.status === "Approved" && (
                                    <span className="inline-flex items-center gap-1 bg-[#DCFCE7] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#166534]">
                                        <Check className="size-3" />
                                        Approved
                                    </span>
                                )}
                                {selected.status === "Rejected" && (
                                    <span className="inline-flex items-center gap-1 bg-[#FEE2E2] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#B91C1C]">
                                        <X className="size-3" />
                                        Rejected
                                    </span>
                                )}
                            </dd>
                        </div>
                        <div className="flex items-center justify-between">
                            <dt className="text-[#64748B]">Main category</dt>
                            <dd className="font-semibold text-[#0D1025]">{selected.category}</dd>
                        </div>
                        <div className="flex items-center justify-between">
                            <dt className="text-[#64748B]">Phone</dt>
                            <dd className="font-semibold text-[#0D1025]">{selected.phone}</dd>
                        </div>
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
                        <div className="flex items-center justify-between">
                            <dt className="text-[#64748B]">Sent on</dt>
                            <dd className="font-semibold text-[#0D1025]">{selected.sentOn}</dd>
                        </div>
                    </dl>

                    <div className="mt-5">
                        <p className="text-[12.5px] font-semibold text-[#0D1025]">
                            Store description
                        </p>
                        <p className="mt-1.5 text-[13px] leading-[1.55] text-[#475569]">
                            {selected.description}
                        </p>
                    </div>

                    <div className="mt-5 space-y-2.5">
                        <button
                            type="button"
                            onClick={() => updateStatus(selected.id, "Approved")}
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
                            onClick={() => updateStatus(selected.id, "Rejected")}
                            className="h-10 w-full cursor-pointer border border-[#B91C1C] bg-white text-[13.5px] font-medium text-[#B91C1C] hover:bg-[#FEF2F2]"
                        >
                            Reject application
                        </button>
                    </div>

                    <p className="mt-4 text-[12px] leading-[1.5] text-[#64748B]">
                        Approving changes this account from Buyer to Seller right away.
                    </p>
                </section>
            </div>
        </div>
    );
}

