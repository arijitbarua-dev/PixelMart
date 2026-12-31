"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Upload, X } from "lucide-react";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";

const categories = [
    "Website templates",
    "UI kits",
    "Source code",
    "Graphics",
    "Illustrations",
    "E-books",
    "Presentations",
];

const fileTypes = ["FIG", "ZIP", "PDF", "PSD", "SVG", "PPTX"];

export default function AddProduct() {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const thumbInputRef = useRef<HTMLInputElement>(null);
    const previewInputRef = useRef<HTMLInputElement>(null);

    const [name, setName] = useState("");
    const [category, setCategory] = useState("");
    const [tags, setTags] = useState("");
    const [shortDesc, setShortDesc] = useState("");
    const [fullDesc, setFullDesc] = useState("");
    const [regularPrice, setRegularPrice] = useState("2200");
    const [discountPrice, setDiscountPrice] = useState("");
    const [fileName, setFileName] = useState("booking-app-kit.fig");
    const [fileProgress] = useState(62);
    const [fileType, setFileType] = useState("FIG");
    const [fileSize, setFileSize] = useState("74 MB");
    const [thumbName, setThumbName] = useState("");
    const [previewCount, setPreviewCount] = useState(0);
    const [submitted, setSubmitted] = useState(false);

    const regNum = Number(regularPrice) || 0;
    const discNum = Number(discountPrice) || 0;
    const hasDiscount = discountPrice.trim().length > 0;
    const isDiscountInvalid = hasDiscount && discNum >= regNum && regNum > 0;

    const effectivePrice = hasDiscount && !isDiscountInvalid ? discNum : regNum;
    const commission = Math.round(effectivePrice * 0.1);
    const earnings = effectivePrice - commission;

    const handleProductFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setFileName(file.name);
        const mb = Math.max(1, Math.round(file.size / (1024 * 1024)));
        setFileSize(`${mb} MB`);
        const ext = file.name.split(".").pop()?.toUpperCase();
        if (ext && fileTypes.includes(ext)) {
            setFileType(ext);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isDiscountInvalid) return;
        setSubmitted(true);
    };

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                Add Product
            </h1>

            {submitted && (
                <div className="border border-[#BBF7D0] bg-[#DCFCE7] px-4 py-3 text-[13.5px] font-medium text-[#166534]">
                    Product submitted for review as Pending. It will go on sale after an admin approves it.
                </div>
            )}

            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Left Column */}
                <div className="space-y-6 lg:col-span-7">
                    {/* Product Information */}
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
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Dokan storefront template"
                                    className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] placeholder:text-[#94A3B8] focus:border-[#1E3CFF] focus:outline-none"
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
                                        <option value="">Choose a category</option>
                                        {categories.map((cat) => (
                                            <option key={cat} value={cat}>
                                                {cat}
                                            </option>
                                        ))}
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
                                        placeholder="Next.js, Storefront"
                                        className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] placeholder:text-[#94A3B8] focus:border-[#1E3CFF] focus:outline-none"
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
                                    maxLength={120}
                                    value={shortDesc}
                                    onChange={(e) => setShortDesc(e.target.value)}
                                    placeholder="One sentence for the product card"
                                    className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] placeholder:text-[#94A3B8] focus:border-[#1E3CFF] focus:outline-none"
                                />
                                <p className="mt-1 text-[11.5px] text-[#64748B]">
                                    Up to 120 characters.
                                </p>
                            </div>

                            <div>
                                <label className="block text-[13px] font-medium text-[#0D1025]">
                                    Full description
                                </label>
                                <textarea
                                    rows={4}
                                    value={fullDesc}
                                    onChange={(e) => setFullDesc(e.target.value)}
                                    placeholder="What is included, who it is for and how to use it"
                                    className="mt-1.5 w-full rounded-none border border-[#CBD5E1] bg-white p-3 text-[13.5px] text-[#0D1025] placeholder:text-[#94A3B8] focus:border-[#1E3CFF] focus:outline-none"
                                />
                            </div>
                        </div>
                    </section>

                    {/* Images */}
                    <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <h2 className="text-[16px] font-semibold text-[#0D1025]">Images</h2>

                        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <p className="text-[13px] font-medium text-[#0D1025]">
                                    Thumbnail image
                                </p>
                                <div className="mt-1.5 flex h-40 flex-col items-center justify-center border border-dashed border-[#94A3B8] bg-[#F8FAFC] px-4 text-center">
                                    <Upload className="size-5 text-[#1E3CFF]" />
                                    <p className="mt-2 text-[11.5px] text-[#475569]">
                                        {thumbName || "One image, 4:3, at least 1200 px wide"}
                                    </p>
                                    <input
                                        ref={thumbInputRef}
                                        type="file"
                                        accept="image/png,image/jpeg"
                                        onChange={(e) => setThumbName(e.target.files?.[0]?.name || "")}
                                        className="hidden"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => thumbInputRef.current?.click()}
                                        className={cn(
                                            buttonVariants({ variant: "outline", size: "sm" }),
                                            "mt-3 h-8 rounded-none border-[#0D1025] bg-white px-4 text-[12px] font-medium text-[#0D1025]"
                                        )}
                                    >
                                        Choose image
                                    </button>
                                </div>
                            </div>

                            <div>
                                <p className="text-[13px] font-medium text-[#0D1025]">
                                    Preview images
                                </p>
                                <div className="mt-1.5 flex h-40 flex-col items-center justify-center border border-dashed border-[#94A3B8] bg-[#F8FAFC] px-4 text-center">
                                    <Upload className="size-5 text-[#1E3CFF]" />
                                    <p className="mt-2 text-[11.5px] text-[#475569]">
                                        {previewCount > 0
                                            ? `${previewCount} image(s) selected`
                                            : "2 to 6 images, PNG or JPG"}
                                    </p>
                                    <input
                                        ref={previewInputRef}
                                        type="file"
                                        multiple
                                        accept="image/png,image/jpeg"
                                        onChange={(e) => setPreviewCount(e.target.files?.length || 0)}
                                        className="hidden"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => previewInputRef.current?.click()}
                                        className={cn(
                                            buttonVariants({ variant: "outline", size: "sm" }),
                                            "mt-3 h-8 rounded-none border-[#0D1025] bg-white px-4 text-[12px] font-medium text-[#0D1025]"
                                        )}
                                    >
                                        Choose images
                                    </button>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Price */}
                    <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <h2 className="text-[16px] font-semibold text-[#0D1025]">Price</h2>

                        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label className="block text-[13px] font-medium text-[#0D1025]">
                                    Regular price (৳)
                                </label>
                                <input
                                    type="number"
                                    min={0}
                                    value={regularPrice}
                                    onChange={(e) => setRegularPrice(e.target.value)}
                                    className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-[13px] font-medium text-[#0D1025]">
                                    Discount price (৳){" "}
                                    <span className="font-normal text-[#64748B]">(optional)</span>
                                </label>
                                <input
                                    type="number"
                                    min={0}
                                    value={discountPrice}
                                    onChange={(e) => setDiscountPrice(e.target.value)}
                                    placeholder="Optional"
                                    className={cn(
                                        "mt-1.5 h-10 w-full rounded-none border bg-white px-3 text-[13.5px] text-[#0D1025] focus:outline-none",
                                        isDiscountInvalid
                                            ? "border-[#DC2626] focus:border-[#DC2626]"
                                            : "border-[#CBD5E1] focus:border-[#1E3CFF]"
                                    )}
                                />
                                {isDiscountInvalid && (
                                    <p className="mt-1.5 flex items-center gap-1 text-[12px] text-[#B91C1C]">
                                        <X className="size-3.5" />
                                        Use a price lower than ৳{regNum.toLocaleString()}.
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="mt-4 space-y-2 bg-[#EEF2FF] px-4 py-3 text-[13px]">
                            <div className="flex items-center justify-between text-[#475569]">
                                <span>Commission, 10%</span>
                                <span className="font-medium text-[#0D1025]">
                                    ৳{commission.toLocaleString()}
                                </span>
                            </div>
                            <div className="flex items-center justify-between text-[#475569]">
                                <span>You earn per sale</span>
                                <span className="font-bold text-[#0D1025]">
                                    ৳{earnings.toLocaleString()}
                                </span>
                            </div>
                        </div>
                    </section>
                </div>

                {/* Right Column */}
                <div className="space-y-6 lg:col-span-5">
                    {/* Product File */}
                    <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <h2 className="text-[16px] font-semibold text-[#0D1025]">
                            Product file
                        </h2>

                        <div className="mt-4">
                            <p className="text-[13px] font-medium text-[#0D1025]">
                                Digital product file
                            </p>
                            <div className="mt-1.5 flex h-40 flex-col items-center justify-center border border-dashed border-[#94A3B8] bg-[#F8FAFC] px-4 text-center">
                                <Upload className="size-5 text-[#1E3CFF]" />
                                <p className="mt-2 text-[11.5px] text-[#475569]">
                                    ZIP, PDF, FIG, PSD, SVG or PPTX, up to 500 MB
                                </p>
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    onChange={handleProductFile}
                                    className="hidden"
                                />
                                <button
                                    type="button"
                                    onClick={() => fileInputRef.current?.click()}
                                    className={cn(
                                        buttonVariants({ variant: "outline", size: "sm" }),
                                        "mt-3 h-8 rounded-none border-[#0D1025] bg-white px-4 text-[12px] font-medium text-[#0D1025]"
                                    )}
                                >
                                    Choose file
                                </button>
                            </div>
                        </div>

                        {/* File Progress */}
                        <div className="mt-4 border border-[#E2E8F0] p-3">
                            <div className="flex items-center justify-between text-[12.5px]">
                                <span className="font-semibold text-[#0D1025]">{fileName}</span>
                                <span className="text-[#475569]">{fileProgress}%</span>
                            </div>
                            <div className="mt-2 h-1.5 w-full bg-[#E2E8F0]">
                                <div
                                    className="h-full bg-[#1E3CFF]"
                                    style={{ width: `${fileProgress}%` }}
                                />
                            </div>
                        </div>

                        <div className="mt-4 space-y-4">
                            <div>
                                <label className="block text-[13px] font-medium text-[#0D1025]">
                                    File type
                                </label>
                                <select
                                    value={fileType}
                                    onChange={(e) => setFileType(e.target.value)}
                                    className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                                >
                                    {fileTypes.map((ft) => (
                                        <option key={ft} value={ft}>
                                            {ft}
                                        </option>
                                    ))}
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
                                    className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] focus:border-[#1E3CFF] focus:outline-none"
                                />
                                <p className="mt-1 text-[11.5px] text-[#64748B]">
                                    Filled in from the file.
                                </p>
                            </div>

                            <p className="text-[12px] leading-[1.5] text-[#64748B]">
                                We store the file privately. Buyers get a download link only after they pay.
                            </p>
                        </div>
                    </section>

                    {/* Submit Card */}
                    <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <p className="text-[12.5px] leading-[1.55] text-[#475569]">
                            Your product is saved as Pending. It goes on sale after an admin approves it.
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
                                Send for review
                            </button>

                            <Link
                                href="/seller/products"
                                className={cn(
                                    buttonVariants({ variant: "outline" }),
                                    "h-10 w-full rounded-none border-[#0D1025] bg-white text-[13.5px] font-medium text-[#0D1025] hover:bg-[#F8FAFC]"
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
