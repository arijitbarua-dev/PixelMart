"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Check, Star } from "lucide-react";
import { useSession } from "@/lib/auth-client";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";

const approvedProducts = [
    {
        id: "dokan-storefront",
        category: "Website templates",
        title: "Dokan storefront template",
        price: "৳1,900",
        oldPrice: "৳2,400",
        rating: "4.8",
        bg: "#DCE5FF",
    },
    {
        id: "freelance-handbook",
        category: "E-books",
        title: "Freelance pricing handbook",
        price: "৳450",
        rating: "4.8",
        bg: "#FAD2C4",
    },
    {
        id: "folio-portfolio",
        category: "Website templates",
        title: "Folio portfolio template",
        price: "৳1,800",
        rating: "4.5",
        bg: "#C7BDFF",
    },
];

export default function SellerProfile() {
    const { data: session } = useSession();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [photoUrl, setPhotoUrl] = useState("");
    const [showLinkInput, setShowLinkInput] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [storeName, setStoreName] = useState("Nodi Studio");
    const [phone, setPhone] = useState("01XXXXXXXXX");
    const [bio, setBio] = useState(
        "Storefronts, portfolios and small-business templates from a two-person team."
    );
    const [contactEmail, setContactEmail] = useState("hello@nodi.example");
    const [website, setWebsite] = useState("https://");
    const [saved, setSaved] = useState(false);

    const avatarSrc = photoUrl || session?.user?.image || "";
    const accountEmail = session?.user?.email || "hello@nodi.example";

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

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        setSaved(true);
    };

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            {/* Header Row */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                    Profile
                </h1>
                <Link
                    href="/creators/nodi-studio"
                    className={cn(
                        buttonVariants({ variant: "outline" }),
                        "h-10 rounded-none border-[#0D1025] bg-white px-5 text-[13.5px] font-medium text-[#0D1025] hover:bg-[#0D1025] hover:text-white"
                    )}
                >
                    View public profile
                </Link>
            </div>

            {saved && (
                <div className="border border-[#BBF7D0] bg-[#DCFCE7] px-4 py-3 text-[13px] font-medium text-[#166534]">
                    Profile changes saved.
                </div>
            )}

            {/* Top 2 Columns */}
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
                        <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden bg-[#FACC35] text-[20px] font-bold text-[#0D1025]">
                            {avatarSrc ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                    src={avatarSrc}
                                    alt={storeName}
                                    referrerPolicy="no-referrer"
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                "NS"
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

                {/* Account Card */}
                <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6 lg:col-span-5">
                    <h2 className="text-[16px] font-semibold text-[#0D1025]">Account</h2>

                    <dl className="mt-5 space-y-4 text-[13px]">
                        <div className="flex items-center justify-between gap-4">
                            <dt className="text-[#64748B]">Email</dt>
                            <dd className="font-semibold text-[#0D1025]">{accountEmail}</dd>
                        </div>
                        <div className="flex items-center justify-between gap-4">
                            <dt className="text-[#64748B]">Role</dt>
                            <dd className="font-semibold text-[#0D1025]">Seller</dd>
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
                        <div className="flex items-center justify-between gap-4">
                            <dt className="text-[#64748B]">Member since</dt>
                            <dd className="font-semibold text-[#0D1025]">3 March 2025</dd>
                        </div>
                    </dl>

                    <p className="mt-6 text-[12px] leading-[1.55] text-[#64748B]">
                        Only an admin can change your role or account status.
                    </p>
                </section>
            </div>

            {/* Your Approved Products */}
            <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                <div className="flex items-center justify-between gap-4">
                    <h2 className="text-[17px] font-semibold text-[#0D1025]">
                        Your approved products
                    </h2>
                    <Link
                        href="/seller/products"
                        className="text-[13px] font-medium text-[#0D1025] underline underline-offset-4 hover:text-[#1E3CFF]"
                    >
                        See all
                    </Link>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {approvedProducts.map((product) => (
                        <article
                            key={product.id}
                            className="flex flex-col border border-[#E2E8F0] bg-white"
                        >
                            <div
                                className="aspect-[16/10] w-full"
                                style={{ backgroundColor: product.bg }}
                            />
                            <div className="flex flex-1 flex-col p-4">
                                <div className="flex items-center justify-between text-[12px] text-[#64748B]">
                                    <span>{product.category}</span>
                                    <span className="inline-flex items-center gap-1 font-semibold text-[#0D1025]">
                                        <Star className="size-3.5 fill-[#1E3CFF] text-[#1E3CFF]" />
                                        {product.rating}
                                    </span>
                                </div>
                                <h3 className="mt-1.5 text-[15px] font-semibold text-[#0D1025]">
                                    {product.title}
                                </h3>
                                <p className="mt-1 text-[12px] text-[#64748B]">
                                    By {storeName}
                                </p>
                                <div className="mt-4 flex items-center justify-between pt-1">
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-[15px] font-bold text-[#0D1025]">
                                            {product.price}
                                        </span>
                                        {product.oldPrice && (
                                            <span className="text-[12px] text-[#94A3B8] line-through">
                                                {product.oldPrice}
                                            </span>
                                        )}
                                    </div>
                                    <Link
                                        href={`/products/${product.id}`}
                                        className={cn(
                                            buttonVariants({ variant: "outline", size: "sm" }),
                                            "h-8 rounded-none border-[#0D1025] px-3 text-[12px] font-medium text-[#0D1025]"
                                        )}
                                    >
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </div>
    );
}
