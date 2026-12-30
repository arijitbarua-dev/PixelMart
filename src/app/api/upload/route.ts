import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        const apiKey = process.env.IMGBB_API;
        if (!apiKey) {
            return NextResponse.json(
                { error: "ImgBB API key is not configured" },
                { status: 500 }
            );
        }

        const formData = await request.formData();
        const file = formData.get("image");

        if (!file || !(file instanceof Blob)) {
            return NextResponse.json(
                { error: "No image file provided" },
                { status: 400 }
            );
        }

        const buffer = await file.arrayBuffer();
        const base64Image = Buffer.from(buffer).toString("base64");

        const body = new FormData();
        body.append("image", base64Image);

        const res = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
            method: "POST",
            body,
        });

        const data = await res.json();

        if (!res.ok || !data?.success) {
            return NextResponse.json(
                { error: data?.error?.message || "Failed to upload image to ImgBB" },
                { status: 502 }
            );
        }

        return NextResponse.json({ url: data.data.display_url || data.data.url });
    } catch {
        return NextResponse.json(
            { error: "Unexpected error while uploading image" },
            { status: 500 }
        );
    }
}

