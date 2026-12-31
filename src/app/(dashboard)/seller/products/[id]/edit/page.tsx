"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Upload, X } from "lucide-react";
import { cn } from "cn";
import {
    getSellerProductByIdAction,
    updateSellerProductAction,
    uploadSellerProductFileAction,
} from "@/lib/actions/seller.actions";
import { buttonVariants } from "@/components/ui/button";

function readFileAsBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            const result = String(reader.result || "");
            resolve(result.includes(",") ? result.split(",")[1] : result);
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
    if (!res.ok || !data.url) throw new Error(data.error || "Upload failed");
    return data.url;
}

export default function UpdateProductPage() {
    const { id } = useParams<{ id: string }>();
    const router = useRouter();

    const [loading, setLoading] = useState(true);
    const [status, setStatus] = useState("pending");
    const [rejectionReason, setRejectionReason] = useState<string | null>(null);
    const [name, setName] = useState("");
    const [category, setCategory] = useState("");
    const [tags, setTags] = useState("");
    const [shortDesc, setShortDesc] = useState("");
    const [fullDesc, setFullDesc] = useState("");
    const [regularPrice, setRegularPrice] = useState("");
    const [discountPrice, setDiscountPrice] = useState("");
    const [thumbnailUrl, setThumbnailUrl] = useState("");
    const [previewImages, setPreviewImages] = useState<string[]>([]);
    const [storageKey, setStorageKey] = useState("");
    const [fileType, setFileType] = useState("ZIP");
    const [fileSize, setFileSize] = useState("");
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!id) return;
        getSellerProductByIdAction(id)
            .then((p) => {
                setStatus(p.status);
                setRejectionReason(p.rejectionReason || null);
                setName(p.name);
                setCategory(p.category);
                setTags((p.tags || []).join(", "));
                setShortDesc(p.shortDescription || "");
                setFullDesc(p.fullDescription || "");
                setRegularPrice(String(p.regularPrice));
                setDiscountPrice(
                    p.discountPrice !== null && p.discountPrice !== undefined
                        ? String(p.discountPrice)
                        : ""
                );
                setThumbnailUrl(p.thumbnailUrl || "");
                setPreviewImages(p.previewImages || []);
                setStorageKey(p.storageKey || "");
                setFileType(p.fileType || "ZIP");
                setFileSize(p.fileSize || "");
            })
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, [id]);

    const regNum = Number(regularPrice) || 0;
    const discNum = Number(discountPrice) || 0;
    const effective = discountPrice.trim() && discNum < regNum ? discNum : regNum;
    const commission = Math.round(effective * 0.1);
    const earnings = Math.max(0, effective - commission);

    const handleReplaceThumb = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const url = await uploadImageToImgBB(file);
        setThumbnailUrl(url);
    };

    const handleReplacePreviews = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        if (files.length < 2 || files.length > 6) {
            setError("Select between 2 and 6 preview images.");
            return;
        }
        const urls = await Promise.all(files.map(uploadImageToImgBB));
        setPreviewImages(urls);
    };

    const handleReplaceFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const ext = file.name.split(".").pop()?.toUpperCase() || fileType;
        const base64Data = await readFileAsBase64(file);
        const res = await uploadSellerProductFileAction({
            fileName: file.name,
            fileType: ext,
            fileSizeBytes: file.size,
            base64Data,
        });
        setStorageKey(res.storageKey);
        setFileType(res.fileType);
        setFileSize(res.fileSize);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setSaving(true);
        try {
            await updateSellerProductAction(id, {
                name,
                category,
                tags: tags
                    .split(",")
                    .map((t) => t.trim())
                    .filter(Boolean),
                shortDescription: shortDesc,
                fullDescription: fullDesc,
                regularPrice: Number(regularPrice),
                discountPrice: discountPrice.trim() ? Number(discountPrice) : null,
                thumbnailUrl,
                previewImages,
                storageKey,
                fileType,
                fileSize,
            });
            router.push("/seller/products");
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to update product");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <div className="mx-auto max-w-6xl py-10 text-[14px] text-[#64748B]">Loading product...</div>;
    }

    return (
        <div className="mx-auto max-w-6xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <h1 className="text-[28px] font-bold tracking-[-0.02em] text-[#0D1025]">
                        Update Product
                    </h1>
                    {status === "rejected" && (
                        <span className="inline-flex items-center gap-1 bg-[#FEE2E2] px-2.5 py-1 text-[11.5px] font-semibold text-[#B91C1C]">
                            <X className="size-3" />
                            Rejected
                        </span>
                    )}
                </div>
                <Link
                    href="/seller/products"
                    className="text-[13px] font-medium text-[#0D1025] underline underline-offset-4 hover:text-[#1E3CFF]"
                >
                    Back to My Products
                </Link>
            </div>

            {status === "rejected" && rejectionReason && (
                <div className="border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-[13px] text-[#991B1B]">
                    <span className="font-semibold">Reason from the admin:</span> {rejectionReason}
                </div>
            )}

            {error && (
                <div className="border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-[13px] text-[#B91C1C]">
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
                                    className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025]"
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
                                        className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025]"
                                    >
                                        <option value="Website templates">Website templates</option>
                                        <option value="UI kits">UI kits</option>
                                        <option value="Source code">Source code</option>
                                        <option value="Graphics">Graphics</option>
                                        <option value="Illustrations">Illustrations</option>
                                        <option value="E-books">E-books</option>
                                        <option value="Presentations">Presentations</option>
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
                                        className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025]"
                                    />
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
                                    className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025]"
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
                                    className="mt-1.5 w-full rounded-none border border-[#CBD5E1] bg-white p-3 text-[13.5px] text-[#0D1025]"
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
                                    <div className="h-28 w-full overflow-hidden bg-[#F1F5F9]">
                                        {thumbnailUrl && (
                                            // eslint-disable-next-line @next/next/no-img-element
                                            <img
                                                src={thumbnailUrl}
                                                alt={name}
                                                className="h-full w-full object-cover"
                                            />
                                        )}
                                    </div>
                                    <label className="mt-3 block cursor-pointer border border-[#0D1025] py-1.5 text-center text-[12px] font-medium text-[#0D1025]">
                                        Replace image
                                        <input
                                            type="file"
                                            accept="image/png,image/jpeg"
                                            onChange={handleReplaceThumb}
                                            className="hidden"
                                        />
                                    </label>
                                </div>
                            </div>

                            <div>
                                <p className="text-[13px] font-medium text-[#0D1025]">
                                    Preview images ({previewImages.length})
                                </p>
                                <label className="mt-1.5 flex h-40 cursor-pointer flex-col items-center justify-center border border-dashed border-[#94A3B8] bg-[#F8FAFC] px-4 text-center">
                                    <Upload className="size-5 text-[#1E3CFF]" />
                                    <p className="mt-2 text-[11.5px] text-[#475569]">
                                        2 to 6 images, PNG or JPG
                                    </p>
                                    <span className="mt-3 border border-[#0D1025] bg-white px-4 py-1.5 text-[12px] font-medium text-[#0D1025]">
                                        Choose images
                                    </span>
                                    <input
                                        type="file"
                                        multiple
                                        accept="image/png,image/jpeg"
                                        onChange={handleReplacePreviews}
                                        className="hidden"
                                    />
                                </label>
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
                                    className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025]"
                                />
                            </div>
                            <div>
                                <label className="block text-[13px] font-medium text-[#0D1025]">
                                    Discount price (৳)
                                </label>
                                <input
                                    type="number"
                                    value={discountPrice}
                                    onChange={(e) => setDiscountPrice(e.target.value)}
                                    placeholder="None"
                                    className="mt-1.5 h-10 w-full rounded-none border border-[#CBD5E1] bg-white px-3 text-[13.5px] text-[#0D1025]"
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
                            <div className="min-w-0">
                                <p className="truncate text-[13px] font-semibold text-[#0D1025]">
                                    {storageKey || "No file"}
                                </p>
                                <p className="text-[11.5px] text-[#64748B]">
                                    {fileType} · {fileSize}
                                </p>
                            </div>
                            <label className="cursor-pointer border border-[#0D1025] bg-white px-3 py-1.5 text-[12px] font-medium text-[#0D1025]">
                                Replace file
                                <input type="file" onChange={handleReplaceFile} className="hidden" />
                            </label>
                        </div>
                    </section>

                    <section className="border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <p className="text-[12.5px] leading-[1.55] text-[#475569]">
                            Saving a rejected product or changing price, files, or images sends this product back to Pending for review.
                        </p>
                        <div className="mt-4 space-y-2.5">
                            <button
                                type="submit"
                                disabled={saving}
                                className={cn(
                                    buttonVariants({ size: "default" }),
                                    "h-10 w-full rounded-none bg-[#1E3CFF] text-[13.5px] font-medium text-white hover:bg-[#1630D9]"
                                )}
                                style={{
                                    clipPath:
                                        "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))",
                                }}
                            >
                                {saving ? "Saving..." : "Save and send for review"}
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
