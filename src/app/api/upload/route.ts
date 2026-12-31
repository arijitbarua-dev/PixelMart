import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import { NextResponse } from "next/server";

const PUBLIC_UPLOAD_DIR = path.resolve(process.cwd(), "public", "uploads");

export async function POST(request: Request) {
    try {
        const formData = await request.formData();
        const file = formData.get("image");

        if (!file || !(file instanceof Blob)) {
            return NextResponse.json(
                { error: "No image file provided" },
                { status: 400 }
            );
        }

        const buffer = Buffer.from(await file.arrayBuffer());
        const base64Image = buffer.toString("base64");

        // Try ImgBB first if configured
        const apiKey = process.env.IMGBB_API;
        if (apiKey) {
            try {
                const body = new FormData();
                body.append("image", base64Image);

                const res = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
                    method: "POST",
                    body,
                });
                const data = await res.json();

                if (res.ok && data?.success) {
                    return NextResponse.json({
                        url: data.data.display_url || data.data.url,
                    });
                }
            } catch {
                // Fall through to local public/uploads storage
            }
        }

        // Fallback: save locally in public/uploads so image previews and products always work
        await fs.mkdir(PUBLIC_UPLOAD_DIR, { recursive: true });
        const mime = file.type || "image/png";
        const ext = mime.includes("jpeg") || mime.includes("jpg")
            ? "jpg"
            : mime.includes("webp")
            ? "webp"
            : "png";
        const filename = `${crypto.randomUUID()}.${ext}`;
        await fs.writeFile(path.join(PUBLIC_UPLOAD_DIR, filename), buffer);

        return NextResponse.json({ url: `/uploads/${filename}` });
    } catch {
        return NextResponse.json(
            { error: "Unexpected error while uploading image" },
            { status: 500 }
        );
    }
}
