"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Upload, X } from "lucide-react";
import { cn } from "cn";
import {
    createSellerProductAction,
    uploadSellerProductFileAction,
} from "@/lib/actions/seller.actions";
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

function readFileAsBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            const result = String(reader.result || "");
            const base64 = result.includes(",") ? result.split(",")[1] : result;
            resolve(base64);
        };
        reader.onerror = () => reject(new Error("Failed to read file"));
        reader.readAsDataURL(file);
    });
}

async function uploadImageToImgBB(file: File): Promise<string> {
    const formData = new FormData();
    formData.append("image", file);
    const res = await fetch("/api/upload", { method: "POST", body: formData });
    const data = await res.json();
    if (!res.ok || !data.url) {
        throw new Error(data.error || "Image upload failed");
    }
    return data.url;
}

export default function AddProduct() {
    const router = useRouter();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const thumbInputRef = useRef<HTMLInputElement>(null);
    const previewInputRef = useRef<HTMLInputElement>(null);

    const [name, setName] = useState("");
    const [category, setCategory] = useState("");
    const [tags, setTags] = useState("");
    const [shortDesc, setShortDesc] = useState("");
    const [fullDesc, setFullDesc] = useState("");
    const [regularPrice, setRegularPrice] = useState("");
    const [discountPrice, setDiscountPrice] = useState("");

    const [thumbnailUrl, setThumbnailUrl] = useState("");
    const [previewImages, setPreviewImages] = useState<string[]>([]);
    const [uploadingThumb, setUploadingThumb] = useState(false);
    const [uploadingPreviews, setUploadingPreviews] = useState(false);

    const [storageKey, setStorageKey] = useState("");
    const [fileName, setFileName] = useState("");
    const [fileProgress, setFileProgress] = useState(0);
    const [fileType, setFileType] = useState("ZIP");
    const [fileSize, setFileSize] = useState("");
    const [uploadingFile, setUploadingFile] = useState(false);

    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    const regNum = Number(regularPrice) || 0;
    const discNum = Number(discountPrice) || 0;
    const hasDiscount = discountPrice.trim().length > 0;
    const isDiscountInvalid = hasDiscount && discNum >= regNum && regNum > 0;

    const effectivePrice = hasDiscount && !isDiscountInvalid ? discNum : regNum;
    const commission = Math.round(effectivePrice * 0.1);
    const earnings = Math.max(0, effectivePrice - commission);

    const handleThumbUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setError("");
        setUploadingThumb(true);
        try {
            const url = await uploadImageToImgBB(file);
            setThumbnailUrl(url);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to upload thumbnail");
        } finally {
            setUploadingThumb(false);
        }
    };

    const handlePreviewsUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        if (files.length === 0) return;

        if (previewImages.length + files.length > 6) {
            setError("You can upload up to 6 preview images.");
            return;
        }
        setError("");
        setUploadingPreviews(true);
        try {
            const urls = await Promise.all(files.map(uploadImageToImgBB));
            setPreviewImages((prev) => [...prev, ...urls].slice(0, 6));
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to upload preview images");
        } finally {
            setUploadingPreviews(false);
            if (previewInputRef.current) previewInputRef.current.value = "";
        }
    };

    const removePreviewImage = (index: number) => {
        setPreviewImages((prev) => prev.filter((_, i) => i !== index));
    };

    const handleProductFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setError("");
        setFileName(file.name);
        setFileProgress(25);
        setUploadingFile(true);

        try {
            const ext = file.name.split(".").pop()?.toUpperCase() || fileType;
            const base64Data = await readFileAsBase64(file);
            setFileProgress(65);

            const res = await uploadSellerProductFileAction({
                fileName: file.name,
                fileType: ext,
                fileSizeBytes: file.size,
                base64Data,
            });

            setStorageKey(res.storageKey);
            setFileType(res.fileType);
            setFileSize(res.fileSize);
            setFileProgress(100);
        } catch (err) {
            setFileProgress(0);
            setStorageKey("");
            setError(err instanceof Error ? err.message : "File upload failed");
        } finally {
            setUploadingFile(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isDiscountInvalid) return;
        if (!thumbnailUrl) {
            setError("Please upload a thumbnail image.");
            return;
        }
        if (previewImages.length < 2) {
            setError("Please upload at least 2 preview images.");
            return;
        }
        if (!storageKey) {
            setError("Please upload the digital product file.");
            return;
        }
        setError("");
        setSubmitting(true);

        try {
            await createSellerProductAction({
                name,
                category,
                tags,
                shortDescription: shortDesc,
                fullDescription: fullDesc,
                regularPrice: Number(regularPrice),
                discountPrice: hasDiscount ? Number(discountPrice) : null,
                thumbnailUrl,
                previewImages,
                storageKey,
                fileType,
                fileSize,
            });
            router.push("/seller/products");
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to submit product");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                Add Product
            </h1>

            {error && (
                <div className="border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-[13.5px] text-[#B91C1C]">
                    {error}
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
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Product title"
                                    className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025] placeholder:text-[#94A3B8] focus:border-[#1E3CFF] focus:outline-none"
                                />
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="block text-[13px] font-medium text-[#0D1025]">
                                        Category
                                    </label>
                                    <select
                                        required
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
                                    required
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
                                    required
                                    value={fullDesc}
                                    onChange={(e) => setFullDesc(e.target.value)}
                                    placeholder="What is included, who it is for and how to use it"
                                    className="mt-1.5 w-full rounded-none border border-[#CBD5E1] bg-white p-3 text-[13.5px] text-[#0D1025] placeholder:text-[#94A3B8] focus:border-[#1E3CFF] focus:outline-none"
                                />
                            </div>
                        </div>
                    </section>

                    <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <h2 className="text-[16px] font-semibold text-[#0D1025]">Images</h2>

                        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <div className="flex items-center justify-between">
                                    <p className="text-[13px] font-medium text-[#0D1025]">
                                        Thumbnail image
                                    </p>
                                    {thumbnailUrl && (
                                        <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#166534]">
                                            <Check className="size-3.5" />
                                            Uploaded
                                        </span>
                                    )}
                                </div>
                                <div className="mt-1.5 flex min-h-40 flex-col items-center justify-center border border-dashed border-[#94A3B8] bg-[#F8FAFC] p-3 text-center">
                                    {thumbnailUrl ? (
                                        <>
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img
                                                src={thumbnailUrl}
                                                alt="Thumbnail preview"
                                                className="h-24 w-full object-cover border border-[#E2E8F0]"
                                            />
                                        </>
                                    ) : (
                                        <>
                                            <Upload className="size-5 text-[#1E3CFF]" />
                                            <p className="mt-2 text-[11.5px] text-[#475569]">
                                                One image, 4:3, at least 1200 px wide
                                            </p>
                                        </>
                                    )}
                                    <input
                                        ref={thumbInputRef}
                                        type="file"
                                        accept="image/png,image/jpeg,image/webp"
                                        onChange={handleThumbUpload}
                                        className="hidden"
                                    />
                                    <button
                                        type="button"
                                        disabled={uploadingThumb}
                                        onClick={() => thumbInputRef.current?.click()}
                                        className={cn(
                                            buttonVariants({ variant: "outline", size: "sm" }),
                                            "mt-3 h-8 rounded-none border-[#0D1025] bg-white px-4 text-[12px] font-medium text-[#0D1025]"
                                        )}
                                    >
                                        {uploadingThumb
                                            ? "Uploading..."
                                            : thumbnailUrl
                                            ? "Replace image"
                                            : "Choose image"}
                                    </button>
                                </div>
                            </div>

                            <div>
                                <div className="flex items-center justify-between">
                                    <p className="text-[13px] font-medium text-[#0D1025]">
                                        Preview images
                                    </p>
                                    {previewImages.length > 0 && (
                                        <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#166534]">
                                            <Check className="size-3.5" />
                                            {previewImages.length} / 6 uploaded
                                        </span>
                                    )}
                                </div>
                                <div className="mt-1.5 flex min-h-40 flex-col items-center justify-center border border-dashed border-[#94A3B8] bg-[#F8FAFC] p-3 text-center">
                                    {previewImages.length > 0 ? (
                                        <div className="grid w-full grid-cols-3 gap-2">
                                            {previewImages.map((url, idx) => (
                                                <div
                                                    key={`${url}-${idx}`}
                                                    className="relative aspect-[4/3] border border-[#E2E8F0] bg-white"
                                                >
                                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                                    <img
                                                        src={url}
                                                        alt={`Preview ${idx + 1}`}
                                                        className="h-full w-full object-cover"
                                                    />
                                                    <button
                                                        type="button"
                                                        onClick={() => removePreviewImage(idx)}
                                                        aria-label="Remove preview image"
                                                        className="absolute top-0.5 right-0.5 flex size-5 items-center justify-center bg-[#0D1025]/80 text-white hover:bg-[#B91C1C]"
                                                    >
                                                        <X className="size-3" />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <>
                                            <Upload className="size-5 text-[#1E3CFF]" />
                                            <p className="mt-2 text-[11.5px] text-[#475569]">
                                                2 to 6 images, PNG or JPG
                                            </p>
                                        </>
                                    )}
                                    <input
                                        ref={previewInputRef}
                                        type="file"
                                        multiple
                                        accept="image/png,image/jpeg,image/webp"
                                        onChange={handlePreviewsUpload}
                                        className="hidden"
                                    />
                                    <button
                                        type="button"
                                        disabled={uploadingPreviews || previewImages.length >= 6}
                                        onClick={() => previewInputRef.current?.click()}
                                        className={cn(
                                            buttonVariants({ variant: "outline", size: "sm" }),
                                            "mt-3 h-8 rounded-none border-[#0D1025] bg-white px-4 text-[12px] font-medium text-[#0D1025]"
                                        )}
                                    >
                                        {uploadingPreviews
                                            ? "Uploading..."
                                            : previewImages.length > 0
                                            ? "Add more images"
                                            : "Choose images"}
                                    </button>
                                </div>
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
                                    required
                                    min={1}
                                    value={regularPrice}
                                    onChange={(e) => setRegularPrice(e.target.value)}
                                    placeholder="0"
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

                <div className="space-y-6 lg:col-span-5">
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
                                    disabled={uploadingFile}
                                    onClick={() => fileInputRef.current?.click()}
                                    className={cn(
                                        buttonVariants({ variant: "outline", size: "sm" }),
                                        "mt-3 h-8 rounded-none border-[#0D1025] bg-white px-4 text-[12px] font-medium text-[#0D1025]"
                                    )}
                                >
                                    {uploadingFile ? "Uploading..." : "Choose file"}
                                </button>
                            </div>
                        </div>

                        {fileName && (
                            <div className="mt-4 border border-[#E2E8F0] p-3">
                                <div className="flex items-center justify-between text-[12.5px]">
                                    <span className="truncate font-semibold text-[#0D1025]">
                                        {fileName}
                                    </span>
                                    <span className="text-[#475569]">{fileProgress}%</span>
                                </div>
                                <div className="mt-2 h-1.5 w-full bg-[#E2E8F0]">
                                    <div
                                        className="h-full bg-[#1E3CFF] transition-all"
                                        style={{ width: `${fileProgress}%` }}
                                    />
                                </div>
                            </div>
                        )}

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
                                    readOnly
                                    value={fileSize}
                                    placeholder="Filled in from the file"
                                    className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-[#F8FAFC] px-3 text-[13.5px] text-[#0D1025]"
                                />
                            </div>

                            <p className="text-[12px] leading-[1.5] text-[#64748B]">
                                We store the file privately. Buyers get a download link only after they pay.
                            </p>
                        </div>
                    </section>

                    <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <p className="text-[12.5px] leading-[1.55] text-[#475569]">
                            Your product is saved as Pending. It goes on sale after an admin approves it.
                        </p>

                        {error && (
                            <p className="mt-3 border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-[12.5px] text-[#B91C1C]">
                                {error}
                            </p>
                        )}

                        <div className="mt-4 space-y-2.5">
                            <button
                                type="submit"
                                disabled={submitting || uploadingFile || uploadingThumb || uploadingPreviews}
                                className={cn(
                                    buttonVariants({ size: "default" }),
                                    "h-10 w-full rounded-none bg-[#1E3CFF] text-[13.5px] font-medium text-white hover:bg-[#1630D9]"
                                )}
                                style={{
                                    clipPath:
                                        "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))",
                                }}
                            >
                                {submitting ? "Submitting..." : "Send for review"}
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
