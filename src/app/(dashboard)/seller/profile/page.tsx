"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { cn } from "cn";
import {
    getSellerProfileAction,
    updateSellerProfileAction,
} from "@/lib/actions/seller.actions";
import { buttonVariants } from "@/components/ui/button";

export default function SellerProfile() {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [loading, setLoading] = useState(true);
    const [photoUrl, setPhotoUrl] = useState("");
    const [showLinkInput, setShowLinkInput] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [storeName, setStoreName] = useState("");
    const [phone, setPhone] = useState("");
    const [bio, setBio] = useState("");
    const [contactEmail, setContactEmail] = useState("");
    const [website, setWebsite] = useState("");
    const [accountEmail, setAccountEmail] = useState("");
    const [accountRole, setAccountRole] = useState("seller");
    const [memberSince, setMemberSince] = useState("");
    const [saved, setSaved] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        getSellerProfileAction()
            .then((p) => {
                setPhotoUrl(p.image || "");
                setStoreName(p.storeName || p.name || "");
                setPhone(p.phone || "");
                setBio(p.bio || "");
                setContactEmail(p.contactEmail || p.email || "");
                setWebsite(p.website || "");
                setAccountEmail(p.email || "");
                setAccountRole(p.role || "seller");
                setMemberSince(
                    p.createdAt ? new Date(p.createdAt).toLocaleDateString() : ""
                );
            })
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setUploading(true);
        try {
            const formData = new FormData();
            formData.append("image", file);
            const res = await fetch("/api/upload", {
                method: "POST",
                body: formData,
            });
            const data = await res.json();
            if (res.ok && data.url) {
                setPhotoUrl(data.url);
            }
        } finally {
            setUploading(false);
            if (fileInputRef.current) fileInputRef.current.value = "";
        }
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setSaved(false);
        try {
            await updateSellerProfileAction({
                storeName,
                phone,
                bio,
                contactEmail,
                website,
                image: photoUrl,
            });
            setSaved(true);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to save profile");
        }
    };

    if (loading) {
        return <div className="mx-auto max-w-6xl py-10 text-[14px] text-[#64748B]">Loading profile...</div>;
    }

    const initials = (storeName || accountEmail || "S")
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            <div>
                <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                    Profile
                </h1>
            </div>

            {saved && (
                <div className="border border-[#BBF7D0] bg-[#DCFCE7] px-4 py-3 text-[13px] font-medium text-[#166534]">
                    Profile changes saved.
                </div>
            )}
            {error && (
                <div className="border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-[13px] text-[#B91C1C]">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <form
                    onSubmit={handleSave}
                    className="border border-[#E2E8F0] bg-white p-5 sm:p-6 lg:col-span-7"
                >
                    <h2 className="text-[16px] font-semibold text-[#0D1025]">
                        Edit profile
                    </h2>

                    <div className="mt-5 flex flex-wrap items-center gap-4">
                        <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden bg-[#FACC35] text-[20px] font-bold text-[#0D1025]">
                            {photoUrl ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                    src={photoUrl}
                                    alt={storeName}
                                    referrerPolicy="no-referrer"
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                initials
                            )}
                        </div>

                        <div>
                            <div className="flex flex-wrap items-center gap-3">
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/*"
                                    onChange={handleUpload}
                                    className="hidden"
                                />
                                <button
                                    type="button"
                                    disabled={uploading}
                                    onClick={() => fileInputRef.current?.click()}
                                    className={cn(
                                        buttonVariants({ variant: "outline", size: "sm" }),
                                        "h-9 rounded-none border-[#0D1025] bg-white px-4 text-[12.5px] font-medium text-[#0D1025]"
                                    )}
                                >
                                    {uploading ? "Uploading..." : "Upload photo"}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setShowLinkInput((v) => !v)}
                                    className="cursor-pointer text-[12.5px] font-medium text-[#0D1025] underline underline-offset-4 hover:text-[#1E3CFF]"
                                >
                                    Use an image link
                                </button>
                            </div>
                            <p className="mt-2 text-[11.5px] text-[#64748B]">
                                PNG or JPG, square, at least 400 px wide.
                            </p>
                        </div>
                    </div>

                    {showLinkInput && (
                        <div className="mt-4">
                            <input
                                type="url"
                                value={photoUrl}
                                onChange={(e) => setPhotoUrl(e.target.value)}
                                placeholder="https://..."
                                className="h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                            />
                        </div>
                    )}

                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <label className="block text-[13px] font-medium text-[#0D1025]">
                                Store name
                            </label>
                            <input
                                type="text"
                                value={storeName}
                                onChange={(e) => setStoreName(e.target.value)}
                                className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-[13px] font-medium text-[#0D1025]">
                                Phone
                            </label>
                            <input
                                type="text"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                            />
                        </div>
                    </div>

                    <div className="mt-4">
                        <label className="block text-[13px] font-medium text-[#0D1025]">
                            Bio
                        </label>
                        <textarea
                            rows={3}
                            value={bio}
                            onChange={(e) => setBio(e.target.value)}
                            className="mt-1.5 w-full rounded-none border border-[#CBD5E1] bg-white p-3 text-[13.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                        />
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <label className="block text-[13px] font-medium text-[#0D1025]">
                                Contact email
                            </label>
                            <input
                                type="email"
                                value={contactEmail}
                                onChange={(e) => setContactEmail(e.target.value)}
                                className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-[13px] font-medium text-[#0D1025]">
                                Website{" "}
                                <span className="font-normal text-[#64748B]">(optional)</span>
                            </label>
                            <input
                                type="url"
                                value={website}
                                onChange={(e) => setWebsite(e.target.value)}
                                placeholder="https://"
                                className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                            />
                        </div>
                    </div>

                    <div className="mt-5 flex items-center gap-3">
                        <button
                            type="submit"
                            className={cn(
                                buttonVariants({ size: "default" }),
                                "h-10 rounded-none bg-[#1E3CFF] px-5 text-[13.5px] font-medium text-white hover:bg-[#1630D9]"
                            )}
                            style={{
                                clipPath:
                                    "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))",
                            }}
                        >
                            Save changes
                        </button>
                    </div>
                </form>

                <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6 lg:col-span-5">
                    <h2 className="text-[16px] font-semibold text-[#0D1025]">Account</h2>

                    <dl className="mt-5 space-y-4 text-[13px]">
                        <div className="flex items-center justify-between gap-4">
                            <dt className="text-[#64748B]">Email</dt>
                            <dd className="font-semibold text-[#0D1025]">{accountEmail}</dd>
                        </div>
                        <div className="flex items-center justify-between gap-4">
                            <dt className="text-[#64748B]">Role</dt>
                            <dd className="font-semibold capitalize text-[#0D1025]">
                                {accountRole}
                            </dd>
                        </div>
                        <div className="flex items-center justify-between gap-4">
                            <dt className="text-[#64748B]">Account status</dt>
                            <dd>
                                <span className="inline-flex items-center gap-1 bg-[#DCFCE7] px-2.5 py-1 text-[11.5px] font-semibold text-[#166534]">
                                    <Check className="size-3" />
                                    Active
                                </span>
                            </dd>
                        </div>
                        {memberSince && (
                            <div className="flex items-center justify-between gap-4">
                                <dt className="text-[#64748B]">Member since</dt>
                                <dd className="font-semibold text-[#0D1025]">{memberSince}</dd>
                            </div>
                        )}
                    </dl>

                    <p className="mt-6 text-[12px] leading-[1.55] text-[#64748B]">
                        Only an admin can change your role or account status.
                    </p>
                </section>
            </div>
        </div>
    );
}
