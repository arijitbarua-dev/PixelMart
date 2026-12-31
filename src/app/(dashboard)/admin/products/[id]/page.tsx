"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Clock, X } from "lucide-react";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";

export default function AdminProductDetailPage() {
    const [status, setStatus] = useState<"Pending" | "Approved" | "Rejected">("Pending");
    const [checks, setChecks] = useState([false, false, false]);
    const [showRejectModal, setShowRejectModal] = useState(false);
    const [reason, setReason] = useState("Preview images are missing or unclear");
    const [details, setDetails] = useState("");

    const toggleCheck = (idx: number) => {
        setChecks((prev) => prev.map((v, i) => (i === idx ? !v : v)));
    };

    const allChecked = checks.every(Boolean);

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                        Booking app UI kit
                    </h1>
                    {status === "Pending" && (
                        <span className="inline-flex items-center gap-1 bg-[#FEF3C7] px-2.5 py-1 text-[11.5px] font-semibold text-[#92400E]">
                            <Clock className="size-3" />
                            Pending
                        </span>
                    )}
                    {status === "Approved" && (
                        <span className="inline-flex items-center gap-1 bg-[#DCFCE7] px-2.5 py-1 text-[11.5px] font-semibold text-[#166534]">
                            <Check className="size-3" />
                            Approved
                        </span>
                    )}
                    {status === "Rejected" && (
                        <span className="inline-flex items-center gap-1 bg-[#FEE2E2] px-2.5 py-1 text-[11.5px] font-semibold text-[#B91C1C]">
                            <X className="size-3" />
                            Rejected
                        </span>
                    )}
                </div>

                <Link
                    href="/admin/products"
                    className="text-[13px] font-medium text-[#0D1025] underline underline-offset-4 hover:text-[#1E3CFF]"
                >
                    Back to Products
                </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Left Column */}
                <div className="space-y-6 lg:col-span-7">
                    {/* Images */}
                    <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <h2 className="text-[16px] font-semibold text-[#0D1025]">Images</h2>

                        <div className="mt-4 aspect-[16/10] w-full bg-[#FBCFE8] p-6">
                            <svg viewBox="0 0 260 160" className="h-full w-full" aria-hidden="true">
                                <rect x="44" y="14" width="76" height="132" fill="#FFFFFF" stroke="#0D1025" strokeWidth="3" />
                                <rect x="54" y="26" width="56" height="44" fill="#FACC35" />
                                <circle cx="82" cy="48" r="12" fill="#FFFFFF" />
                                <rect x="54" y="80" width="14" height="14" fill="#FB7185" />
                                <rect x="74" y="82" width="32" height="5" fill="#475569" />
                                <rect x="54" y="102" width="14" height="14" fill="#A7F3D0" />
                                <rect x="74" y="104" width="26" height="5" fill="#475569" />
                                <rect x="140" y="14" width="76" height="132" fill="#1E3CFF" stroke="#0D1025" strokeWidth="3" />
                                <circle cx="178" cy="50" r="18" fill="#FF6347" />
                                <rect x="152" y="80" width="52" height="6" fill="#FFFFFF" />
                                <rect x="152" y="92" width="40" height="5" fill="#93C5FD" />
                                <rect x="152" y="114" width="52" height="14" fill="#FACC35" />
                            </svg>
                        </div>

                        <div className="mt-3 grid grid-cols-3 gap-3">
                            <div className="aspect-[16/10] bg-[#FBCFE8]" />
                            <div className="aspect-[16/10] bg-[#DCE5FF]" />
                            <div className="aspect-[16/10] bg-[#FEF3C7]" />
                        </div>
                    </section>

                    {/* Description */}
                    <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <h2 className="text-[16px] font-semibold text-[#0D1025]">
                            Description
                        </h2>
                        <div className="mt-3 space-y-3 text-[13.5px] leading-[1.6] text-[#475569]">
                            <p>
                                Screens for booking a salon, a clinic visit or a table, from the first search to the confirmation.
                            </p>
                            <p>
                                Every screen is built from one set of components, so changing a color or a font updates the whole kit.
                            </p>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-2">
                            {["Booking", "Mobile", "UI kit"].map((tag) => (
                                <span
                                    key={tag}
                                    className="bg-[#EEF2FF] px-3 py-1 text-[12px] font-medium text-[#1E293B]"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Right Column */}
                <div className="space-y-6 lg:col-span-5">
                    {/* Submission */}
                    <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <h2 className="text-[16px] font-semibold text-[#0D1025]">
                            Submission
                        </h2>

                        <div className="mt-4 flex items-center gap-3">
                            <div className="flex size-10 shrink-0 items-center justify-center bg-[#FACC35] text-[12px] font-bold text-[#0D1025]">
                                NS
                            </div>
                            <div>
                                <p className="text-[13.5px] font-semibold text-[#0D1025]">
                                    Nodi Studio
                                </p>
                                <p className="text-[12px] text-[#64748B]">
                                    Seller, 24 approved products
                                </p>
                            </div>
                        </div>

                        <dl className="mt-5 space-y-3 text-[13px]">
                            <div className="flex items-center justify-between">
                                <dt className="text-[#64748B]">Category</dt>
                                <dd className="font-semibold text-[#0D1025]">UI kits</dd>
                            </div>
                            <div className="flex items-center justify-between">
                                <dt className="text-[#64748B]">Regular price</dt>
                                <dd className="font-semibold text-[#0D1025]">৳2,200</dd>
                            </div>
                            <div className="flex items-center justify-between">
                                <dt className="text-[#64748B]">Discount price</dt>
                                <dd className="font-semibold text-[#0D1025]">None</dd>
                            </div>
                            <div className="flex items-center justify-between">
                                <dt className="text-[#64748B]">File type</dt>
                                <dd className="font-semibold text-[#0D1025]">FIG</dd>
                            </div>
                            <div className="flex items-center justify-between">
                                <dt className="text-[#64748B]">File size</dt>
                                <dd className="font-semibold text-[#0D1025]">74 MB</dd>
                            </div>
                            <div className="flex items-center justify-between">
                                <dt className="text-[#64748B]">Submitted</dt>
                                <dd className="font-semibold text-[#0D1025]">27 Dec 2026</dd>
                            </div>
                        </dl>

                        <button
                            type="button"
                            className={cn(
                                buttonVariants({ variant: "outline" }),
                                "mt-5 h-10 w-full rounded-none border-[#0D1025] bg-white text-[13px] font-medium text-[#0D1025]"
                            )}
                        >
                            Download file to check
                        </button>
                    </section>

                    {/* Decision */}
                    <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <h2 className="text-[16px] font-semibold text-[#0D1025]">Decision</h2>
                        <p className="mt-3 text-[12.5px] font-semibold text-[#0D1025]">
                            Check before you approve
                        </p>

                        <div className="mt-3 space-y-2.5">
                            {[
                                "The previews show the real product",
                                "The file opens and matches the description",
                                "The category, price and tags are correct",
                            ].map((label, idx) => (
                                <label
                                    key={label}
                                    className="flex cursor-pointer items-center gap-2.5 text-[12.5px] text-[#1E293B]"
                                >
                                    <input
                                        type="checkbox"
                                        checked={checks[idx]}
                                        onChange={() => toggleCheck(idx)}
                                        className="size-3.5 accent-[#1E3CFF]"
                                    />
                                    <span>{label}</span>
                                </label>
                            ))}
                        </div>

                        <div className="mt-5 space-y-2.5">
                            <button
                                type="button"
                                onClick={() => setStatus("Approved")}
                                disabled={!allChecked && status === "Pending"}
                                className={cn(
                                    buttonVariants({ size: "default" }),
                                    "h-10 w-full rounded-none bg-[#1E3CFF] text-[13.5px] font-medium text-white hover:bg-[#1630D9] disabled:opacity-60"
                                )}
                                style={{
                                    clipPath:
                                        "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))",
                                }}
                            >
                                Approve product
                            </button>

                            <button
                                type="button"
                                onClick={() => setShowRejectModal(true)}
                                className="h-10 w-full cursor-pointer border border-[#B91C1C] bg-white text-[13.5px] font-medium text-[#B91C1C] hover:bg-[#FEF2F2]"
                            >
                                Reject product
                            </button>
                        </div>

                        <p className="mt-3 text-[11.5px] text-[#64748B]">
                            Rejecting asks for a reason, and the seller sees it.
                        </p>
                    </section>
                </div>
            </div>

            {showRejectModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div
                        className="w-full max-w-md border border-[#E2E8F0] bg-white p-6"
                        style={{ boxShadow: "8px 8px 0px #1E3CFF" }}
                    >
                        <h2 className="text-[20px] font-bold text-[#0D1025]">
                            Reject Booking app UI kit?
                        </h2>
                        <p className="mt-1.5 text-[13px] text-[#475569]">
                            Nodi Studio will see this reason next to the product and can send it again.
                        </p>
                        <div className="mt-4 space-y-2">
                            {[
                                "Preview images are missing or unclear",
                                "The file does not match the description",
                                "The work belongs to someone else",
                                "Another reason",
                            ].map((r) => (
                                <label key={r} className="flex items-center gap-2 text-[13px]">
                                    <input
                                        type="radio"
                                        checked={reason === r}
                                        onChange={() => setReason(r)}
                                        className="accent-[#1E3CFF]"
                                    />
                                    <span>{r}</span>
                                </label>
                            ))}
                        </div>
                        <textarea
                            rows={3}
                            value={details}
                            onChange={(e) => setDetails(e.target.value)}
                            placeholder="Tell the seller exactly what to fix"
                            className="mt-4 w-full border border-[#CBD5E1] p-3 text-[13px]"
                        />
                        <div className="mt-4 flex gap-3">
                            <button
                                type="button"
                                onClick={() => {
                                    setStatus("Rejected");
                                    setShowRejectModal(false);
                                }}
                                className="h-10 bg-[#B91C1C] px-5 text-[13px] font-medium text-white"
                            >
                                Reject product
                            </button>
                            <button
                                type="button"
                                onClick={() => setShowRejectModal(false)}
                                className="h-10 border border-[#0D1025] px-5 text-[13px] font-medium text-[#0D1025]"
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

