"use client";

import { useState } from "react";
import Link from "next/link";
import { Upload, X } from "lucide-react";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";

export default function UpdateProductPage() {
    const [name, setName] = useState("Storefront icon pack");
    const [category, setCategory] = useState("Graphics");
    const [tags, setTags] = useState("Icons, Storefront, SVG");
    const [shortDesc, setShortDesc] = useState("A matching set of icons for online shops, in SVG.");
    const [fullDesc, setFullDesc] = useState(
        "Cart, delivery, payment and account icons drawn on one pixel grid. Each icon is a separate SVG file, so you can recolor it in your code or your design tool."
    );
    const [regularPrice, setRegularPrice] = useState("600");
    const [discountPrice, setDiscountPrice] = useState("");
    const [fileType, setFileType] = useState("ZIP");
    const [fileSize, setFileSize] = useState("9 MB");
    const [saved, setSaved] = useState(false);

    const regNum = Number(regularPrice) || 0;
    const commission = Math.round(regNum * 0.1);
    const earnings = regNum - commission;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSaved(true);
    };

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                        Update Product
                    </h1>
                    <span className="inline-flex items-center gap-1 bg-[#FEE2E2] px-2.5 py-1 text-[11.5px] font-semibold text-[#B91C1C]">
                        <X className="size-3" />
                        Rejected
                    </span>
                </div>
                <Link
                    href="/seller/products"
                    className="text-[13px] font-medium text-[#0D1025] underline underline-offset-4 hover:text-[#1E3CFF]"
                >
                    Back to My Products
                </Link>
            </div>

            {/* Admin Rejection Banner */}
            <div className="border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-[13px] text-[#991B1B]">
                <span className="font-semibold">Reason from the admin:</span> Preview images are missing. Add at least 2 and send it again.
            </div>

            {saved && (
                <div className="border border-[#BBF7D0] bg-[#DCFCE7] px-4 py-3 text-[13px] font-medium text-[#166534]">
                    Changes saved and sent back to Pending for admin review.
                </div>
            )}

            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="space-y-6 lg:col-span-7">
                    <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <h2 className="text-[16px] font-semibold text-[#0D1025]">
                            Product information
                        </h2>

                        <div className="mt-5 space-y-4">
                            <div>
                                <label className="block text-[13px] font-medium text-[#0D1025]">
                                    Product name
                                </label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                                />
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="block text-[13px] font-medium text-[#0D1025]">
                                        Category
                                    </label>
                                    <select
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                        className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                                    >
                                        <option value="Graphics">Graphics</option>
                                        <option value="Website templates">Website templates</option>
                                        <option value="UI kits">UI kits</option>
                                        <option value="E-books">E-books</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-[13px] font-medium text-[#0D1025]">
                                        Tags
                                    </label>
                                    <input
                                        type="text"
                                        value={tags}
                                        onChange={(e) => setTags(e.target.value)}
                                        className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                                    />
                                    <p className="mt-1 text-[11.5px] text-[#64748B]">
                                        Separate tags with a comma.
                                    </p>
                                </div>
                            </div>

                            <div>
                                <label className="block text-[13px] font-medium text-[#0D1025]">
                                    Short description
                                </label>
                                <input
                                    type="text"
                                    value={shortDesc}
                                    onChange={(e) => setShortDesc(e.target.value)}
                                    className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-[13px] font-medium text-[#0D1025]">
                                    Full description
                                </label>
                                <textarea
                                    rows={4}
                                    value={fullDesc}
                                    onChange={(e) => setFullDesc(e.target.value)}
                                    className="mt-1.5 w-full rounded-none border border-[#CBD5E1] bg-white p-3 text-[13.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                                />
                            </div>
                        </div>
                    </section>

                    <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <h2 className="text-[16px] font-semibold text-[#0D1025]">Images</h2>
                        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <p className="text-[13px] font-medium text-[#0D1025]">
                                    Thumbnail image
                                </p>
                                <div className="mt-1.5 border border-[#E2E8F0] p-3">
                                    <div className="h-28 w-full bg-[#F1F5F9]" />
                                    <button
                                        type="button"
                                        className={cn(
                                            buttonVariants({ variant: "outline", size: "sm" }),
                                            "mt-3 h-8 w-full rounded-none border-[#0D1025] bg-white text-[12px] font-medium text-[#0D1025]"
                                        )}
                                    >
                                        Replace image
                                    </button>
                                </div>
                            </div>

                            <div>
                                <p className="text-[13px] font-medium text-[#0D1025]">
                                    Preview images
                                </p>
                                <div className="mt-1.5 flex h-40 flex-col items-center justify-center border border-dashed border-[#DC2626] bg-[#FEF2F2]/40 px-4 text-center">
                                    <Upload className="size-5 text-[#1E3CFF]" />
                                    <p className="mt-2 text-[11.5px] text-[#475569]">
                                        2 to 6 images, PNG or JPG
                                    </p>
                                    <button
                                        type="button"
                                        className={cn(
                                            buttonVariants({ variant: "outline", size: "sm" }),
                                            "mt-3 h-8 rounded-none border-[#0D1025] bg-white px-4 text-[12px] font-medium text-[#0D1025]"
                                        )}
                                    >
                                        Choose images
                                    </button>
                                </div>
                                <p className="mt-1.5 flex items-center gap-1 text-[11.5px] text-[#B91C1C]">
                                    <X className="size-3.5" />
                                    Add at least 2 preview images.
                                </p>
                            </div>
                        </div>
                    </section>

                    <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <h2 className="text-[16px] font-semibold text-[#0D1025]">Price</h2>
                        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label className="block text-[13px] font-medium text-[#0D1025]">
                                    Regular price (৳)
                                </label>
                                <input
                                    type="number"
                                    value={regularPrice}
                                    onChange={(e) => setRegularPrice(e.target.value)}
                                    className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-[13px] font-medium text-[#0D1025]">
                                    Discount price (৳) <span className="font-normal text-[#64748B]">(optional)</span>
                                </label>
                                <input
                                    type="number"
                                    value={discountPrice}
                                    onChange={(e) => setDiscountPrice(e.target.value)}
                                    placeholder="None"
                                    className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                                />
                            </div>
                        </div>

                        <div className="mt-4 space-y-2 bg-[#EEF2FF] px-4 py-3 text-[13px]">
                            <div className="flex items-center justify-between text-[#475569]">
                                <span>Commission, 10%</span>
                                <span className="font-medium text-[#0D1025]">৳{commission}</span>
                            </div>
                            <div className="flex items-center justify-between text-[#475569]">
                                <span>You earn per sale</span>
                                <span className="font-bold text-[#0D1025]">৳{earnings}</span>
                            </div>
                        </div>
                    </section>
                </div>

                <div className="space-y-6 lg:col-span-5">
                    <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <h2 className="text-[16px] font-semibold text-[#0D1025]">Product file</h2>

                        <div className="mt-4 flex items-center justify-between border border-[#E2E8F0] p-3">
                            <div>
                                <p className="text-[13px] font-semibold text-[#0D1025]">
                                    storefront-icons.zip
                                </p>
                                <p className="text-[11.5px] text-[#64748B]">Uploaded 19 Dec 2026</p>
                            </div>
                            <button
                                type="button"
                                className={cn(
                                    buttonVariants({ variant: "outline", size: "sm" }),
                                    "h-8 rounded-none border-[#0D1025] bg-white px-3 text-[12px] font-medium text-[#0D1025]"
                                )}
                            >
                                Replace file
                            </button>
                        </div>

                        <div className="mt-4 space-y-4">
                            <div>
                                <label className="block text-[13px] font-medium text-[#0D1025]">
                                    File type
                                </label>
                                <select
                                    value={fileType}
                                    onChange={(e) => setFileType(e.target.value)}
                                    className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025]"
                                >
                                    <option value="ZIP">ZIP</option>
                                    <option value="FIG">FIG</option>
                                    <option value="SVG">SVG</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-[13px] font-medium text-[#0D1025]">
                                    File size
                                </label>
                                <input
                                    type="text"
                                    value={fileSize}
                                    onChange={(e) => setFileSize(e.target.value)}
                                    className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025]"
                                />
                            </div>
                        </div>
                    </section>

                    <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <p className="text-[12.5px] leading-[1.55] text-[#475569]">
                            Saving sends this product back to Pending. It goes on sale after an admin approves it.
                        </p>
                        <div className="mt-4 space-y-2.5">
                            <button
                                type="submit"
                                className={cn(
                                    buttonVariants({ size: "default" }),
                                    "h-10 w-full rounded-none bg-[#1E3CFF] text-[13.5px] font-medium text-white hover:bg-[#1630D9]"
                                )}
                                style={{
                                    clipPath:
                                        "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))",
                                }}
                            >
                                Save and send for review
                            </button>
                            <Link
                                href="/seller/products"
                                className={cn(
                                    buttonVariants({ variant: "outline" }),
                                    "h-10 w-full rounded-none border-[#0D1025] bg-white text-[13.5px] font-medium text-[#0D1025]"
                                )}
                            >
                                Cancel
                            </Link>
                        </div>
                    </section>
                </div>
            </form>
        </div>
    );
}

