"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { cn } from "cn";
import {
    getBuyerProfileAction,
    updateBuyerProfileAction,
} from "@/lib/actions/buyer.actions";
import { buttonVariants } from "@/components/ui/button";

export default function BuyerProfilePage() {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [loading, setLoading] = useState(true);
    const [photoUrl, setPhotoUrl] = useState("");
    const [showLinkInput, setShowLinkInput] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [bio, setBio] = useState("");
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("buyer");
    const [memberSince, setMemberSince] = useState("");
    const [saved, setSaved] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;
        getBuyerProfileAction()
            .then((p) => {
                if (!active) return;
                setPhotoUrl(p.image || "");
                setName(p.name || "");
                setPhone(p.phone || "");
                setBio(p.bio || "");
                setEmail(p.email || "");
                setRole(p.role || "buyer");
                setMemberSince(
                    p.createdAt ? new Date(p.createdAt).toLocaleDateString() : ""
                );
            })
            .catch((err) => {
                if (active) setError(err instanceof Error ? err.message : "Failed to load profile");
            })
            .finally(() => {
                if (active) setLoading(false);
            });
        return () => {
            active = false;
        };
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
            await updateBuyerProfileAction({
                name,
                phone,
                bio,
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

    const initials = (name || email || "B")
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                Profile
            </h1>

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
                {/* Edit Profile */}
                <form
                    onSubmit={handleSave}
                    className="border border-[#E2E8F0] bg-white p-5 sm:p-6 lg:col-span-7"
                >
                    <h2 className="text-[16px] font-semibold text-[#0D1025]">
                        Edit profile
                    </h2>

                    <div className="mt-5 flex flex-wrap items-center gap-4">
                        <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden bg-[#FBCFE8] text-[20px] font-bold text-[#0D1025]">
                            {photoUrl ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                    src={photoUrl}
                                    alt={name}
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
                                Name
                            </label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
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
                                placeholder="01XXXXXXXXX"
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
                        <button
                            type="button"
                            onClick={() => setSaved(false)}
                            className={cn(
                                buttonVariants({ variant: "outline" }),
                                "h-10 rounded-none border-[#0D1025] bg-white px-5 text-[13.5px] font-medium text-[#0D1025]"
                            )}
                        >
                            Cancel
                        </button>
                    </div>
                </form>

                {/* Account */}
                <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6 lg:col-span-5">
                    <h2 className="text-[16px] font-semibold text-[#0D1025]">Account</h2>

                    <dl className="mt-5 space-y-4 text-[13px]">
                        <div className="flex items-center justify-between gap-4">
                            <dt className="text-[#64748B]">Email</dt>
                            <dd className="font-semibold text-[#0D1025]">{email}</dd>
                        </div>
                        <div className="flex items-center justify-between gap-4">
                            <dt className="text-[#64748B]">Role</dt>
                            <dd className="font-semibold capitalize text-[#0D1025]">{role}</dd>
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

